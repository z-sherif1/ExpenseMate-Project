from django.db.models import Sum
from django.utils import timezone
from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView

from budgets.models import Budget
from goals.models import Goal
from transactions.models import Category, Transaction

from .serializers import (
    AddSavingsSerializer,
    BudgetSerializer,
    CategorySerializer,
    GoalSerializer,
    TransactionSerializer,
)


class OwnedByUserMixin:
    """Every user only sees and edits their own rows."""

    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return super().get_queryset().filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class CategoryViewSet(OwnedByUserMixin, viewsets.ModelViewSet):
    queryset = Category.objects.all().order_by('name')
    serializer_class = CategorySerializer


class TransactionViewSet(OwnedByUserMixin, viewsets.ModelViewSet):
    queryset = Transaction.objects.select_related('category').order_by('-date', '-created_at')
    serializer_class = TransactionSerializer


class BudgetViewSet(OwnedByUserMixin, viewsets.ModelViewSet):
    queryset = Budget.objects.all().order_by('-year', '-month')
    serializer_class = BudgetSerializer


class GoalViewSet(OwnedByUserMixin, viewsets.ModelViewSet):
    queryset = Goal.objects.all().order_by('target_date')
    serializer_class = GoalSerializer

    @action(detail=True, methods=['post'], url_path='add-savings')
    def add_savings(self, request, pk=None):
        goal = self.get_object()
        serializer = AddSavingsSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        amount = serializer.validated_data['amount']
        if goal.current_amount + amount > goal.target_amount:
            return Response(
                {'amount': ['This amount exceeds your remaining goal amount.']},
                status=status.HTTP_400_BAD_REQUEST,
            )
        goal.current_amount += amount
        goal.save()
        return Response(GoalSerializer(goal, context={'request': request}).data)


class DashboardSummaryView(APIView):
    """Same numbers as the HTML dashboard, for the current month."""

    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        today = timezone.now().date()
        month_tx = Transaction.objects.filter(
            user=request.user, date__year=today.year, date__month=today.month
        )
        total_income = month_tx.filter(category__category_type='INCOME').aggregate(t=Sum('amount'))['t'] or 0
        total_expenses = month_tx.filter(category__category_type='EXPENSE').aggregate(t=Sum('amount'))['t'] or 0

        budget = Budget.objects.filter(user=request.user, month=today.month, year=today.year).first()
        budget_data = None
        if budget:
            budget_data = {
                'amount': budget.amount,
                'spent': total_expenses,
                'remaining': budget.amount - total_expenses,
                'percentage': int((total_expenses / budget.amount) * 100),
            }

        goals = Goal.objects.filter(user=request.user).order_by('target_date')
        recent = month_tx.order_by('-date', '-created_at')[:5]
        ctx = {'request': request}
        return Response({
            'month': today.month,
            'year': today.year,
            'total_income': total_income,
            'total_expenses': total_expenses,
            'balance': total_income - total_expenses,
            'budget': budget_data,
            'goals': GoalSerializer(goals, many=True, context=ctx).data,
            'recent_transactions': TransactionSerializer(recent, many=True, context=ctx).data,
        })
