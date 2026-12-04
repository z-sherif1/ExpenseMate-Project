from django.shortcuts import render,redirect,get_object_or_404
from django.urls import reverse_lazy
from django.views.generic import CreateView,UpdateView,DeleteView,DetailView,ListView,TemplateView
from django.contrib.auth.mixins import LoginRequiredMixin, PermissionRequiredMixin

from .models import Transaction,Category
from .forms import CategoryForm,TransactionForm
# Create your views here.

# Category CRUD

# list categories
class CategoryListView(LoginRequiredMixin,ListView):
    model = Category
    template_name = 'transactions/category_list.html'
    context_object_name = 'categories'

    def get_queryset(self):
        return Category.objects.filter(user=self.request.user)

# create Category
class CategoryCreateView(LoginRequiredMixin,CreateView):
    model = Category
    form_class = CategoryForm
    template_name = 'transactions/category_create.html'
    success_url = reverse_lazy('category_list')

    def form_valid(self, form):
        form.instance.user = self.request.user
        return super().form_valid(form)
    

# Update Category
class CategoryUpdateView(LoginRequiredMixin,UpdateView):
    model = Category
    form_class = CategoryForm
    template_name = 'transactions/category_update.html'
    success_url = reverse_lazy('category_list')

    def get_queryset(self):
        return Category.objects.filter(user=self.request.user)
    

# Delete Category
class CategoryDeleteView(LoginRequiredMixin,DeleteView):
    model = Category
    template_name = 'transactions/category_delete.html'
    success_url = reverse_lazy('category_list')

    def get_queryset(self):
        return Category.objects.filter(user=self.request.user)
    



# Transactions

# Transaction CRUD


# List Transactions
class TransactionListView(LoginRequiredMixin, ListView):
    model = Transaction
    template_name = 'transactions/transaction_list.html'
    context_object_name = 'transactions'

    def get_queryset(self):
        return Transaction.objects.filter(
            user=self.request.user
        ).order_by('-date')


# Create Transaction
class TransactionCreateView(LoginRequiredMixin, CreateView):
    model = Transaction
    form_class = TransactionForm
    template_name = 'transactions/transaction_create.html'
    success_url = reverse_lazy('transaction_list')

    def get_form_kwargs(self):
        kwargs = super().get_form_kwargs()
        kwargs['user'] = self.request.user
        return kwargs

    def form_valid(self, form):
        form.instance.user = self.request.user
        return super().form_valid(form)


# Update Transaction
class TransactionUpdateView(LoginRequiredMixin, UpdateView):
    model = Transaction
    form_class = TransactionForm
    template_name = 'transactions/transaction_update.html'
    success_url = reverse_lazy('transaction_list')

    def get_queryset(self):
        return Transaction.objects.filter(user=self.request.user)

    def get_form_kwargs(self):
        kwargs = super().get_form_kwargs()
        kwargs['user'] = self.request.user
        return kwargs


# Delete Transaction
class TransactionDeleteView(LoginRequiredMixin, DeleteView):
    model = Transaction
    template_name = 'transactions/transaction_delete.html'
    success_url = reverse_lazy('transaction_list')

    def get_queryset(self):
        return Transaction.objects.filter(user=self.request.user)



# Receipt scanning (Gemini)

import io

from django.http import JsonResponse
from django.views import View
from PIL import Image, UnidentifiedImageError

from .receipt_scanner import ReceiptScanError, scan_receipt, ALLOWED_MIME_TYPES, MAX_IMAGE_BYTES


class ReceiptScanView(LoginRequiredMixin, View):
    """POST a receipt photo, get suggested transaction fields back as JSON.

    Nothing is saved: the user reviews the filled form and submits it.
    The uploaded image is not stored.
    """

    def post(self, request):
        upload = request.FILES.get('receipt')
        if upload is None:
            return JsonResponse({'error': 'No image uploaded.'}, status=400)
        if upload.size > MAX_IMAGE_BYTES:
            return JsonResponse({'error': 'Image is larger than 5 MB.'}, status=400)

        data = upload.read()
        try:
            with Image.open(io.BytesIO(data)) as img:
                mime_type = Image.MIME.get(img.format)
        except (UnidentifiedImageError, OSError):
            return JsonResponse({'error': 'That file is not an image.'}, status=400)
        if mime_type not in ALLOWED_MIME_TYPES:
            return JsonResponse({'error': 'Use a JPG, PNG or WEBP image.'}, status=400)

        categories = list(
            Category.objects.filter(user=request.user, category_type='EXPENSE')
            .values_list('name', flat=True)
        )
        try:
            result = scan_receipt(data, mime_type, categories)
        except ReceiptScanError as exc:
            return JsonResponse({'error': str(exc)}, status=exc.status)

        category = Category.objects.filter(
            user=request.user, category_type='EXPENSE', name=result['category']
        ).first() if result['category'] else None
        result['category_id'] = category.pk if category else None
        return JsonResponse(result)
