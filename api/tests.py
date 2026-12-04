from datetime import date, timedelta
from decimal import Decimal

from django.contrib.auth.models import User
from django.test import override_settings
from django.utils import timezone
from rest_framework.authtoken.models import Token
from rest_framework.test import APITestCase

from budgets.models import Budget
from goals.models import Goal
from transactions.models import Category, Transaction


@override_settings(ALLOWED_HOSTS=['testserver'])
class ApiTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user('zed', password='pw12345!x')
        self.other = User.objects.create_user('other', password='pw12345!x')
        self.food = Category.objects.create(user=self.user, name='Food', category_type='EXPENSE')
        self.salary = Category.objects.create(user=self.user, name='Salary', category_type='INCOME')
        self.other_cat = Category.objects.create(user=self.other, name='Secret', category_type='EXPENSE')
        self.client.force_authenticate(self.user)

    # auth
    def test_requires_auth(self):
        self.client.force_authenticate(None)
        for url in ['/api/categories/', '/api/transactions/', '/api/budgets/', '/api/goals/', '/api/dashboard/']:
            self.assertEqual(self.client.get(url).status_code, 403, url)

    def test_token_login(self):
        self.client.force_authenticate(None)
        resp = self.client.post('/api/auth/token/', {'username': 'zed', 'password': 'pw12345!x'})
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.data['token'], Token.objects.get(user=self.user).key)
        self.client.credentials(HTTP_AUTHORIZATION='Token ' + resp.data['token'])
        self.assertEqual(self.client.get('/api/categories/').status_code, 200)

    # categories
    def test_categories_only_own(self):
        resp = self.client.get('/api/categories/')
        self.assertEqual({c['name'] for c in resp.data}, {'Food', 'Salary'})

    def test_category_create_and_duplicate(self):
        body = {'name': 'Fun', 'category_type': 'EXPENSE'}
        self.assertEqual(self.client.post('/api/categories/', body).status_code, 201)
        self.assertEqual(self.client.post('/api/categories/', body).status_code, 400)

    def test_cannot_touch_other_users_category(self):
        self.assertEqual(self.client.get(f'/api/categories/{self.other_cat.pk}/').status_code, 404)
        self.assertEqual(self.client.delete(f'/api/categories/{self.other_cat.pk}/').status_code, 404)

    # transactions
    def test_transaction_crud(self):
        resp = self.client.post('/api/transactions/', {
            'category': self.food.pk, 'amount': '50.00', 'description': 'coffee', 'date': '2026-12-01',
        })
        self.assertEqual(resp.status_code, 201, resp.data)
        self.assertEqual(resp.data['category_name'], 'Food')
        tx = Transaction.objects.get()
        self.assertEqual(tx.user, self.user)
        resp = self.client.patch(f'/api/transactions/{tx.pk}/', {'amount': '60.00'})
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(self.client.delete(f'/api/transactions/{tx.pk}/').status_code, 204)

    def test_transaction_rejects_bad_amount_and_foreign_category(self):
        bad = self.client.post('/api/transactions/', {'category': self.food.pk, 'amount': '0', 'date': '2026-12-01'})
        self.assertEqual(bad.status_code, 400)
        foreign = self.client.post('/api/transactions/', {'category': self.other_cat.pk, 'amount': '5', 'date': '2026-12-01'})
        self.assertEqual(foreign.status_code, 400)

    # budgets
    def test_budget_validation(self):
        ok = self.client.post('/api/budgets/', {'amount': '1000', 'month': 12, 'year': 2026})
        self.assertEqual(ok.status_code, 201, ok.data)
        dup = self.client.post('/api/budgets/', {'amount': '500', 'month': 12, 'year': 2026})
        self.assertEqual(dup.status_code, 400)
        bad_month = self.client.post('/api/budgets/', {'amount': '500', 'month': 13, 'year': 2026})
        self.assertEqual(bad_month.status_code, 400)

    # goals
    def test_goal_add_savings(self):
        resp = self.client.post('/api/goals/', {
            'title': 'Laptop', 'target_amount': '1000', 'target_date': str(date.today() + timedelta(days=90)),
        })
        self.assertEqual(resp.status_code, 201, resp.data)
        gid = resp.data['id']
        ok = self.client.post(f'/api/goals/{gid}/add-savings/', {'amount': '400'})
        self.assertEqual(ok.status_code, 200)
        self.assertEqual(ok.data['percentage'], 40)
        too_much = self.client.post(f'/api/goals/{gid}/add-savings/', {'amount': '700'})
        self.assertEqual(too_much.status_code, 400)
        self.assertEqual(Goal.objects.get(pk=gid).current_amount, Decimal('400.00'))

    def test_goal_current_cannot_exceed_target(self):
        resp = self.client.post('/api/goals/', {
            'title': 'X', 'target_amount': '100', 'current_amount': '200', 'target_date': '2027-01-01',
        })
        self.assertEqual(resp.status_code, 400)

    # dashboard
    def test_dashboard_summary(self):
        today = timezone.now().date()
        Transaction.objects.create(user=self.user, category=self.salary, amount=1000, date=today)
        Transaction.objects.create(user=self.user, category=self.food, amount=250, date=today)
        Budget.objects.create(user=self.user, amount=500, month=today.month, year=today.year)
        data = self.client.get('/api/dashboard/').data
        self.assertEqual(Decimal(str(data['total_income'])), Decimal('1000'))
        self.assertEqual(Decimal(str(data['balance'])), Decimal('750'))
        self.assertEqual(data['budget']['percentage'], 50)
        self.assertEqual(len(data['recent_transactions']), 2)
