from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.models import User
from django.contrib.auth.mixins import LoginRequiredMixin
from django.contrib.auth.views import LoginView,LogoutView
from django.contrib.auth.decorators import login_required
from django.urls import reverse_lazy
from .models import Profile
from .forms import RegisterForm, ProfileForm
# Create your views here.

def register_view(request):
    if request.method == 'POST':
        form = RegisterForm(request.POST)
        if form.is_valid():
            username = form.cleaned_data['username']
            email = form.cleaned_data['email']
            password = form.cleaned_data['password1']

            User.objects.create_user(
                username=username,
                email=email,
                password=password
            )
            return redirect('login')
    else:
        form = RegisterForm()
    return render(request, 'accounts/register.html', {'form':form})

class UserLoginView(LoginView):
    template_name = 'accounts/login.html'
    next_page = reverse_lazy('profile')

class UserLogoutView(LogoutView):
    next_page = reverse_lazy('login')

@login_required
def profile_view(request):
    user_profile = get_object_or_404(Profile,user=request.user)
    return render(request ,'accounts/profile.html', {'user_profile':user_profile})

@login_required
def profile_update_view(request):
    user_profile = get_object_or_404(Profile,user=request.user)
    if request.method == 'POST':
        form = ProfileForm(request.POST,request.FILES ,instance=user_profile) 
        if form.is_valid():
            form.save()
            return redirect('profile')

    else:
        form = ProfileForm(instance=user_profile)

    return render(request , 'accounts/profile_update.html' , {'form':form})