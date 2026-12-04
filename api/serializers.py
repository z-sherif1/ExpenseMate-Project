from decimal import Decimal

from rest_framework import serializers

from budgets.models import Budget
from goals.models import Goal
from transactions.models import Category, Transaction


class UserOwnedCategoryField(serializers.PrimaryKeyRelatedField):
    """Only lets a user pick their own categories."""

    def get_queryset(self):
        request = self.context.get('request')
        if request is None or not request.user.is_authenticated:
            return Category.objects.none()
        return Category.objects.filter(user=request.user)


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'category_type']

    def validate(self, attrs):
        # The model has a unique (user, name, type) constraint, but user is
        # not a serializer field, so check it here for a clean 400 error.
        request = self.context['request']
        name = attrs.get('name', getattr(self.instance, 'name', None))
        category_type = attrs.get('category_type', getattr(self.instance, 'category_type', None))
        clash = Category.objects.filter(
            user=request.user, name=name, category_type=category_type
        )
        if self.instance:
            clash = clash.exclude(pk=self.instance.pk)
        if clash.exists():
            raise serializers.ValidationError('You already have this category.')
        return attrs


class TransactionSerializer(serializers.ModelSerializer):
    category = UserOwnedCategoryField(required=False, allow_null=True)
    category_name = serializers.CharField(source='category.name', read_only=True, default=None)
    category_type = serializers.CharField(source='category.category_type', read_only=True, default=None)

    class Meta:
        model = Transaction
        fields = [
            'id', 'category', 'category_name', 'category_type',
            'amount', 'description', 'date', 'created_at', 'updated_at',
        ]
        read_only_fields = ['created_at', 'updated_at']

    def validate_amount(self, value):
        if value <= 0:
            raise serializers.ValidationError('Amount must be greater than zero.')
        return value


class BudgetSerializer(serializers.ModelSerializer):
    class Meta:
        model = Budget
        fields = ['id', 'amount', 'month', 'year', 'created_at', 'updated_at']
        read_only_fields = ['created_at', 'updated_at']

    def validate_amount(self, value):
        if value <= 0:
            raise serializers.ValidationError('Amount must be greater than zero.')
        return value

    def validate_month(self, value):
        if not 1 <= value <= 12:
            raise serializers.ValidationError('Month must be between 1 and 12.')
        return value

    def validate(self, attrs):
        request = self.context['request']
        month = attrs.get('month', getattr(self.instance, 'month', None))
        year = attrs.get('year', getattr(self.instance, 'year', None))
        clash = Budget.objects.filter(user=request.user, month=month, year=year)
        if self.instance:
            clash = clash.exclude(pk=self.instance.pk)
        if clash.exists():
            raise serializers.ValidationError('You already have a budget for this month.')
        return attrs


class GoalSerializer(serializers.ModelSerializer):
    remaining = serializers.SerializerMethodField()
    percentage = serializers.SerializerMethodField()
    is_completed = serializers.SerializerMethodField()

    class Meta:
        model = Goal
        fields = [
            'id', 'title', 'target_amount', 'current_amount', 'target_date',
            'remaining', 'percentage', 'is_completed', 'created_at', 'updated_at',
        ]
        read_only_fields = ['created_at', 'updated_at']

    def get_remaining(self, obj):
        return obj.target_amount - obj.current_amount

    def get_percentage(self, obj):
        return int((obj.current_amount / obj.target_amount) * 100)

    def get_is_completed(self, obj):
        return obj.current_amount == obj.target_amount

    def validate(self, attrs):
        target = attrs.get('target_amount', getattr(self.instance, 'target_amount', None))
        current = attrs.get('current_amount', getattr(self.instance, 'current_amount', 0))
        if target is not None and target <= 0:
            raise serializers.ValidationError({'target_amount': 'Target must be greater than zero.'})
        if current < 0:
            raise serializers.ValidationError({'current_amount': 'Cannot be negative.'})
        if target is not None and current > target:
            raise serializers.ValidationError({'current_amount': 'Cannot exceed the target amount.'})
        return attrs


class AddSavingsSerializer(serializers.Serializer):
    amount = serializers.DecimalField(max_digits=15, decimal_places=2, min_value=Decimal('0.01'))
