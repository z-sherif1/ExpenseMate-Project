import io
import json
import os
from unittest import mock

from django.contrib.auth.models import User
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase, override_settings
from django.urls import reverse
from PIL import Image

from .models import Category


def make_png():
    buf = io.BytesIO()
    Image.new('RGB', (10, 10), 'white').save(buf, format='PNG')
    return buf.getvalue()


def fake_gemini(payload):
    resp = mock.Mock()
    resp.status_code = 200
    resp.ok = True
    resp.json.return_value = {
        'steps': [{'type': 'model_output', 'content': [{'type': 'text', 'text': json.dumps(payload)}]}]
    }
    return resp


@override_settings(ALLOWED_HOSTS=['testserver'])
class ReceiptScanTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user('zed', password='pw12345!x')
        self.food = Category.objects.create(user=self.user, name='Food', category_type='EXPENSE')
        self.url = reverse('receipt_scan')

    def upload(self, content=None, name='r.png'):
        return SimpleUploadedFile(name, content or make_png(), content_type='image/png')

    def test_requires_login(self):
        resp = self.client.post(self.url, {'receipt': self.upload()})
        self.assertEqual(resp.status_code, 302)

    @mock.patch.dict(os.environ, {'GEMINI_API_KEY': 'test-key'})
    @mock.patch('transactions.receipt_scanner.requests.post')
    def test_scan_returns_fields(self, post):
        post.return_value = fake_gemini({
            'is_receipt': True, 'total_amount': 125.5, 'date': '2026-12-01',
            'merchant': 'Spinneys', 'category': 'Food',
        })
        self.client.force_login(self.user)
        resp = self.client.post(self.url, {'receipt': self.upload()})
        self.assertEqual(resp.status_code, 200)
        data = resp.json()
        self.assertEqual(data['amount'], '125.50')
        self.assertEqual(data['date'], '2026-12-01')
        self.assertEqual(data['category_id'], self.food.pk)
        # key goes in a header, never in the URL
        self.assertNotIn('test-key', post.call_args.args[0])
        self.assertEqual(post.call_args.kwargs['headers']['x-goog-api-key'], 'test-key')

    @mock.patch.dict(os.environ, {'GEMINI_API_KEY': 'test-key'})
    @mock.patch('transactions.receipt_scanner.requests.post')
    def test_unknown_category_and_bad_values_are_dropped(self, post):
        post.return_value = fake_gemini({
            'is_receipt': True, 'total_amount': -3, 'date': '2099-01-01',
            'merchant': None, 'category': 'Made up',
        })
        self.client.force_login(self.user)
        data = self.client.post(self.url, {'receipt': self.upload()}).json()
        self.assertIsNone(data['amount'])
        self.assertIsNone(data['date'])
        self.assertIsNone(data['category_id'])

    @mock.patch.dict(os.environ, {'GEMINI_API_KEY': 'test-key'})
    @mock.patch('transactions.receipt_scanner.requests.post')
    def test_not_a_receipt(self, post):
        post.return_value = fake_gemini({
            'is_receipt': False, 'total_amount': None, 'date': None,
            'merchant': None, 'category': None,
        })
        self.client.force_login(self.user)
        resp = self.client.post(self.url, {'receipt': self.upload()})
        self.assertEqual(resp.status_code, 422)

    def test_missing_key(self):
        self.client.force_login(self.user)
        with mock.patch.dict(os.environ, {}, clear=False):
            os.environ.pop('GEMINI_API_KEY', None)
            resp = self.client.post(self.url, {'receipt': self.upload()})
        self.assertEqual(resp.status_code, 503)

    def test_rejects_non_image(self):
        self.client.force_login(self.user)
        resp = self.client.post(self.url, {'receipt': self.upload(b'not an image', 'x.png')})
        self.assertEqual(resp.status_code, 400)

    def test_no_file(self):
        self.client.force_login(self.user)
        self.assertEqual(self.client.post(self.url).status_code, 400)

    def test_create_page_has_scan_card(self):
        self.client.force_login(self.user)
        resp = self.client.get(reverse('transaction_create'))
        self.assertContains(resp, 'receiptScan')
