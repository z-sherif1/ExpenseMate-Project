from django.contrib import admin
from .models import Category, Transaction

# Register your models here.
@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'user', 'category_type')
    list_filter = ('category_type',)
    search_fields = ('name', 'user__username')


@admin.register(Transaction)
class TransactionAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'category', 'amount', 'date')
    list_filter = ('date', 'category')
    search_fields = ('user__username', 'description')
    ordering = ('-date',)