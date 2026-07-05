Portfolio

A full-stack developer portfolio built with a React/Vite frontend and a Django REST Framework backend. The frontend presents the portfolio sections, while the backend provides a REST API and Django admin interface for managing portfolio projects and uploaded project images.

## Main Features

- Responsive single-page portfolio interface
- Home, About, Skills, Projects, Experience, Services, and Contact sections
- React Router navigation with section-based scrolling
- Material UI components and icons
- Project data loaded from a Django REST API
- Project image uploads through Django
- CRUD API for portfolio projects
- Django admin panel for project management
- Contact form submission with validation and notifications

## Technology Stack

### Frontend

- React 19
- Vite
- React Router
- Material UI
- Axios
- React Toastify
- Day.js

### Backend

- Python
- Django 5.2
- Django REST Framework
- django-cors-headers
- django-filter
- drf-spectacular
- Pillow
- SQLite for local development

## Project Structure

```text
project-root/
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   ├── portfolio/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── asgi.py
│   │   └── wsgi.py
│   └── projects/
│       ├── migrations/
│       ├── admin.py
│       ├── models.py
│       ├── serializers.py
│       ├── urls.py
│       └── views.py
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Prerequisites

Install the following before running the project:

- Python 3.10 or a compatible Python version
- Node.js and npm
- Git

## Backend Setup

Open PowerShell in the project root and run:

```powershell
cd backend
py -3.10 -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver


## Frontend Setup

cd frontend
npm install
npm run dev
