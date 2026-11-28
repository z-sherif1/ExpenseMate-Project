
from django.shortcuts import render
from django.contrib.auth.decorators import login_required
from django.db.models import Sum
from django.utils import timezone

from transactions.models import Transaction
from budgets.models import Budget
from goals.models import Goal


@login_required
def dashboard_view(request):

    today = timezone.now().date()

    # 1. Current Month Transactions
    transactions = Transaction.objects.filter(
        user=request.user,
        date__year=today.year,
        date__month=today.month
    )

    # 2. Total Income
    total_income = transactions.filter(
        category__category_type='INCOME'
    ).aggregate(total=Sum('amount'))['total'] or 0

    # 3. Total Expenses
    total_expenses = transactions.filter(
        category__category_type='EXPENSE'
    ).aggregate(total=Sum('amount'))['total'] or 0

    # 4. Current Balance
    balance = total_income - total_expenses

    # 5. Current Month Budget
    budget = Budget.objects.filter(
        user=request.user,
        month=today.month,
        year=today.year
    ).first()

    if budget:
        budget_expenses = total_expenses
        budget_remaining = budget.amount - budget_expenses

        budget_percentage = int(
            (budget_expenses / budget.amount) * 100
        )
    else:
        budget_expenses = 0
        budget_remaining = 0
        budget_percentage = 0

    # 6. Savings Goals
    goals = Goal.objects.filter(
        user=request.user
    ).order_by('target_date')

    for goal in goals:
        goal.remaining = goal.target_amount - goal.current_amount

        goal.percentage = int(
            (goal.current_amount / goal.target_amount) * 100
        )

        goal.is_completed = (
            goal.current_amount == goal.target_amount
        )

    # 7. Recent Transactions
    recent_transactions = transactions.order_by('-date', '-created_at')[:5]

    context = {
        'total_income': total_income,
        'total_expenses': total_expenses,
        'balance': balance,

        'budget': budget,
        'budget_expenses': budget_expenses,
        'budget_remaining': budget_remaining,
        'budget_percentage': budget_percentage,

        'goals': goals,
        'recent_transactions': recent_transactions,
    }

    return render(
        request,
        'dashboard/dashboard.html',
        context
    )
