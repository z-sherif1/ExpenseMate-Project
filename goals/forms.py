
from django import forms
from .models import Goal


class GoalForm(forms.ModelForm):

    class Meta:
        model = Goal
        fields = [
            'title',
            'target_amount',
            'current_amount',
            'target_date',
        ]

        widgets = {
            'target_date': forms.DateInput(
                attrs={'type': 'date'}
            ),
        }


class AddSavingsForm(forms.Form):

    amount = forms.DecimalField(
        max_digits=15,
        decimal_places=2,
        min_value=0.01,
        widget=forms.NumberInput(attrs={
            'step': '0.01',
            'placeholder': 'Enter amount'
        })
    )
