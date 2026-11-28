from django.urls import path
from .views import register_view, profile_update_view,profile_view, UserLoginView, UserLogoutView

urlpatterns = [
    path('register/', register_view, name='register'),
    path('signin/', UserLoginView.as_view(), name='login'),
    path('signout/', UserLogoutView.as_view(), name='logout'),
    path('profile/', profile_view, name='profile'),
    path('profile/update/', profile_update_view, name='profile_update'),
]
