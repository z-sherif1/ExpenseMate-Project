from django.urls import include, path
from rest_framework.authtoken.views import obtain_auth_token
from rest_framework.routers import DefaultRouter

from . import views

router = DefaultRouter()
router.register('categories', views.CategoryViewSet, basename='api-category')
router.register('transactions', views.TransactionViewSet, basename='api-transaction')
router.register('budgets', views.BudgetViewSet, basename='api-budget')
router.register('goals', views.GoalViewSet, basename='api-goal')

urlpatterns = [
    path('auth/token/', obtain_auth_token, name='api-token'),
    path('dashboard/', views.DashboardSummaryView.as_view(), name='api-dashboard'),
    path('', include(router.urls)),
]
