from ai_assistant.services import generate_ai_response

answer = generate_ai_response(
    "Give me three simple tips to reduce monthly expenses."
)

print("AI Response:")
print(answer)