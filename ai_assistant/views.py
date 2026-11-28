
from django.shortcuts import render
from django.contrib.auth.decorators import login_required

from .services import generate_ai_response


@login_required
def chat_view(request):

    ai_response = None

    if request.method == 'POST':
        user_message = request.POST.get('message')

        if user_message:
            ai_response = generate_ai_response(user_message)

    context = {
        'ai_response': ai_response,
    }

    return render(
        request,
        'ai_assistant/chat.html',
        context
    )
