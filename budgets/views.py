from django.shortcuts import render

from django.urls import reverse_lazy
from django.views.generic import CreateView, UpdateView, DeleteView, ListView
from django.contrib.auth.mixins import LoginRequiredMixin
from django.db.models import Sum

from transactions.models import Transaction

from .models import Budget
from .forms import BudgetForm
# Create your views here.


# List Budgets

class BudgetListView(LoginRequiredMixin, ListView):
    model = Budget
    template_name = 'budgets/budget_list.html'
    context_object_name = 'budgets'

    def get_queryset(self):
        budgets = Budget.objects.filter(
            user=self.request.user
        ).order_by('-year', '-month')

        for budget in budgets:
            expenses = Transaction.objects.filter(
                user=self.request.user,
                category__category_type='EXPENSE',
                date__year=budget.year,
                date__month=budget.month
            ).aggregate(total=Sum('amount'))

            budget.total_expenses = expenses['total'] or 0
            budget.remaining = budget.amount - budget.total_expenses

            budget.percentage = (
                budget.total_expenses / budget.amount
            ) * 100

        return budgets


# Create Budget
class BudgetCreateView(LoginRequiredMixin, CreateView):
    model = Budget
    form_class = BudgetForm
    template_name = 'budgets/budget_create.html'
    success_url = reverse_lazy('budget_list')

    def form_valid(self, form):
        form.instance.user = self.request.user
        return super().form_valid(form)


# Update Budget
class BudgetUpdateView(LoginRequiredMixin, UpdateView):
    model = Budget
    form_class = BudgetForm
    template_name = 'budgets/budget_update.html'
    success_url = reverse_lazy('budget_list')

    def get_queryset(self):
        return Budget.objects.filter(user=self.request.user)


# Delete Budget
class BudgetDeleteView(LoginRequiredMixin, DeleteView):
    model = Budget
    template_name = 'budgets/budget_delete.html'
    success_url = reverse_lazy('budget_list')

    def get_queryset(self):
        return Budget.objects.filter(user=self.request.user)

