
from django.db import models
from django.contrib.auth.models import User


class Goal(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='goals'
    )

    title = models.CharField(max_length=100)

    target_amount = models.DecimalField(
        max_digits=15,
        decimal_places=2
    )

    current_amount = models.DecimalField(
        max_digits=15,
        decimal_places=2,
        default=0
    )

    target_date = models.DateField()

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.CheckConstraint(
                condition=models.Q(target_amount__gt=0),
                name='goal_target_amount_positive'
            ),
            models.CheckConstraint(
                condition=models.Q(current_amount__gte=0),
                name='goal_current_amount_non_negative'
            ),
            models.CheckConstraint(
                condition=models.Q(current_amount__lte=models.F('target_amount')),
                name='goal_current_not_exceed_target'
            ),
        ]

    def __str__(self):
        return self.title
