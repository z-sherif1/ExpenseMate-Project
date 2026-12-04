
from django.urls import path
from . import views

urlpatterns = [
    # Category CRUD
    path('categories/', views.CategoryListView.as_view(), name='category_list'),

    path('categories/create/', views.CategoryCreateView.as_view(), name='category_create'),

    path('categories/<int:pk>/update/', views.CategoryUpdateView.as_view(), name='category_update'),

    path('categories/<int:pk>/delete/', views.CategoryDeleteView.as_view(), name='category_delete'),

        # Transaction CRUD
    path('', views.TransactionListView.as_view(), name='transaction_list'),
    path('create/', views.TransactionCreateView.as_view(), name='transaction_create'),
    path('scan-receipt/', views.ReceiptScanView.as_view(), name='receipt_scan'),
    path('<int:pk>/update/', views.TransactionUpdateView.as_view(), name='transaction_update'),
    path('<int:pk>/delete/', views.TransactionDeleteView.as_view(), name='transaction_delete'),
]
