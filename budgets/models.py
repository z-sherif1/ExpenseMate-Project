
from django.db import models
from django.contrib.auth.models import User


class Budget(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='budgets'
    )

    amount = models.DecimalField(
        max_digits=15,
        decimal_places=2
    )

    month = models.PositiveSmallIntegerField()

    year = models.PositiveSmallIntegerField()

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['user', 'month', 'year'],
                name='unique_monthly_budget_per_user'
            ),
            models.CheckConstraint(
                condition=models.Q(amount__gt=0),
                name='budget_amount_positive'
            ),
            models.CheckConstraint(
                condition=models.Q(month__gte=1, month__lte=12),
                name='budget_month_valid'
            ),
        ]

    def __str__(self):
        return f'{self.user.username} - {self.month}/{self.year}'
