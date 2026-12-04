# ExpenseMate 💰

### Personal Finance Management System

ExpenseMate is a web-based personal finance management system built with Django. It helps users manage their income and expenses, organize financial transactions, set monthly budgets, track savings goals, and monitor their financial activity through a dashboard.

The project aims to provide a simple and organized way to understand personal finances and manage money more effectively.

---

## ✨ Features

### 🔐 User Authentication
- User registration and login.
- Secure logout functionality.
- User profile management.
- Update personal profile information.

### 💸 Income & Expense Management
- Add, edit, view, and delete financial transactions.
- Separate income and expense transactions.
- Organize transactions using categories.
- Each user manages their own financial records.

### 🔌 REST API (Django REST Framework)
- The `api` app exposes categories, transactions, budgets and goals as a JSON API under `/api/`, plus `POST /api/goals/<id>/add-savings/` and `GET /api/dashboard/` (same numbers as the dashboard page).
- Auth: your logged-in session, or a token from `POST /api/auth/token/` (`username`, `password`), sent as `Authorization: Token <key>`.
- Every user only sees their own data. Run `python manage.py migrate` once (token table).
- Browse it at `/api/` while logged in.

### 🏷️ Category Management
- Create custom transaction categories.
- Organize income and expenses separately.
- Edit and delete categories.

### 📊 Budget Management
- Create monthly budgets.
- Track monthly spending.
- Calculate remaining budget.
- Monitor expenses against the allocated budget.

### 🎯 Savings Goals
- Create personal savings goals.
- Set target amounts.
- Track current savings progress.
- Add money to existing goals.

### 📈 Financial Dashboard
- View total monthly income.
- View total monthly expenses.
- Calculate monthly balance.
- Monitor monthly budget usage.
- Track savings goals.
- View recent transactions.

### 🤖 AI Assistant
- Integrated AI chatbot powered by OpenRouter.
- Provides a conversational interface for general questions.
- Uses the OpenRouter API to communicate with an AI model.

> Note: The AI Assistant currently works as a general-purpose chatbot and is not connected to the user's financial database.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming language |
| Django | Web framework |
| Django REST Framework | REST API support |
| SQLite | Database |
| HTML5 | Page structure |
| CSS3 | Styling |
| JavaScript | Frontend interactions |
| Bootstrap 5 | Responsive UI components |
| Bootstrap Icons | Icons |
| OpenRouter API | AI chatbot integration |

---

## 📁 Project Structure

```text
ExpenseMate/
│
├── accounts/
│   ├── models.py
│   ├── views.py
│   ├── forms.py
│   └── urls.py
│
├── transactions/
│   ├── models.py
│   ├── views.py
│   ├── forms.py
│   └── urls.py
│
├── budgets/
│   ├── models.py
│   ├── views.py
│   ├── forms.py
│   └── urls.py
│
├── goals/
│   ├── models.py
│   ├── views.py
│   ├── forms.py
│   └── urls.py
│
├── dashboard/
│   ├── views.py
│   └── urls.py
│
├── ai_assistant/
│   ├── views.py
│   └── urls.py
│
├── config/
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
│
├── templates/
│
├── static/
│   ├── css/
│   └── js/
│
├── manage.py
├── requirements.txt
└── README.md
```

---

## 🚀 Getting Started

Follow these steps to run ExpenseMate locally.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/ExpenseMate.git
```

```bash
cd ExpenseMate
```

### 2. Create a Virtual Environment

```bash
python -m venv venv
```

Activate it:

**Windows:**
```bash
venv\Scripts\activate
```

**Linux / macOS:**
```bash
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

Add your OpenRouter API key:

```env
OPENROUTER_API_KEY=your_api_key_here
```

You can obtain an API key from [OpenRouter](https://openrouter.ai/).

Never commit your `.env` file or expose your API keys publicly.

### 5. Apply Database Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 6. Create a Superuser

```bash
python manage.py createsuperuser
```

### 7. Run the Development Server

```bash
python manage.py runserver
```

Open your browser and visit:

```text
http://127.0.0.1:8000/
```

---

## 🧠 Core Financial Calculations

ExpenseMate uses separate calculations for monthly balance and budget tracking.

**Monthly Balance**

```text
Monthly Balance = Total Income - Total Expenses
```

**Remaining Budget**

```text
Remaining Budget = Monthly Budget - Total Expenses
```

The monthly balance represents the difference between income and expenses, while the remaining budget represents the unspent portion of the allocated monthly budget.

---

## 🔒 Security

- Authentication is required for protected application features.
- Financial records are associated with their respective users.
- User-specific data is filtered to prevent access to other users' records.
- API keys and sensitive configuration values should be stored in environment variables.

---

## 🔮 Future Improvements

Potential enhancements for future versions:

- Connect the AI Assistant to financial records for personalized insights.
- Add advanced financial analytics and visual reports.
- Integrate currency conversion.
- Add financial notifications and reminders.
- Improve automated testing and API documentation.

---

## 👨‍💻 Author

**Zeyad Sherif**

- GitHub: [@z-sherif1](https://github.com/z-sherif1)

---

## 📄 License

No license has been specified yet. All rights are reserved unless a license is added to this repository.

---

⭐ If you find this project interesting, feel free to explore the repository!
