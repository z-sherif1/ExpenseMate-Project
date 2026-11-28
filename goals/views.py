from django.shortcuts import render, redirect
from django.contrib.auth.decorators import login_required
from django.shortcuts import get_object_or_404, redirect, render
from .forms import GoalForm, AddSavingsForm

from django.urls import reverse_lazy
from django.views.generic import (
    CreateView,
    ListView,
    UpdateView,
    DeleteView,
)
from django.contrib.auth.mixins import LoginRequiredMixin

from .models import Goal
from .forms import GoalForm


# CREATE
class GoalCreateView(LoginRequiredMixin, CreateView):
    model = Goal
    form_class = GoalForm
    template_name = 'goals/goal_create.html'
    success_url = reverse_lazy('goal_list')

    def form_valid(self, form):
        form.instance.user = self.request.user
        return super().form_valid(form)


# LIST

class GoalListView(LoginRequiredMixin, ListView):
    model = Goal
    template_name = 'goals/goal_list.html'
    context_object_name = 'goals'

    def get_queryset(self):
        goals = Goal.objects.filter(
            user=self.request.user
        ).order_by('target_date')

        for goal in goals:
            goal.remaining = goal.target_amount - goal.current_amount

            goal.percentage = int(
                (goal.current_amount / goal.target_amount) * 100
            )

            goal.is_completed = (
                goal.current_amount == goal.target_amount
            )

        return goals


# UPDATE
class GoalUpdateView(LoginRequiredMixin, UpdateView):
    model = Goal
    form_class = GoalForm
    template_name = 'goals/goal_update.html'
    success_url = reverse_lazy('goal_list')

    def get_queryset(self):
        return Goal.objects.filter(user=self.request.user)


# DELETE
class GoalDeleteView(LoginRequiredMixin, DeleteView):
    model = Goal
    template_name = 'goals/goal_delete.html'
    success_url = reverse_lazy('goal_list')

    def get_queryset(self):
        return Goal.objects.filter(user=self.request.user)

# ---------------------


@login_required
def add_savings(request, pk):

    goal = get_object_or_404(
        Goal,
        pk=pk,
        user=request.user
    )

    if request.method == 'POST':

        form = AddSavingsForm(request.POST)

        if form.is_valid():

            amount = form.cleaned_data['amount']

            if goal.current_amount + amount <= goal.target_amount:

                goal.current_amount += amount
                goal.save()

                return redirect('goal_list')

            form.add_error(
                'amount',
                'This amount exceeds your remaining goal amount.'
            )

    else:
        form = AddSavingsForm()

    remaining = goal.target_amount - goal.current_amount

    return render(request, 'goals/add_savings.html', {
        'form': form,
        'goal': goal,
        'remaining': remaining
    })
