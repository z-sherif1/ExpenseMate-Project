
from django.urls import path
from . import views

urlpatterns = [
    path('', views.GoalListView.as_view(), name='goal_list'),

    path('create/', views.GoalCreateView.as_view(), name='goal_create'),

    path('<int:pk>/update/', views.GoalUpdateView.as_view(), name='goal_update'),

    path('<int:pk>/delete/', views.GoalDeleteView.as_view(), name='goal_delete'),

    path(
        '<int:pk>/add-savings/',
        views.add_savings,
        name='add_savings'
    ),
]
