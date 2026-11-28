
import os
import requests
from dotenv import load_dotenv

load_dotenv()

api_key = os.getenv("OPENROUTER_API_KEY")

if not api_key:
    print("API Key not found!")
else:
    response = requests.post(
        "https://openrouter.ai/api/v1/chat/completions",
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
        json={
            "model": "openrouter/free",
            "messages": [
                {
                    "role": "user",
                    "content": "Hello! Introduce yourself as ExpenseMate AI Assistant."
                }
            ]
        },
        timeout=60
    )

    print("Status Code:", response.status_code)

    if response.ok:
        data = response.json()
        print("AI Response:")
        print(data["choices"][0]["message"]["content"])
    else:
        print("Error:")
        print(response.text)
