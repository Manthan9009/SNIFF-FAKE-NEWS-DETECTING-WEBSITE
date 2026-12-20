# SNIFF — AI-Powered Fake News Detection Platform

A full-stack fake news verification and media literacy web application combining **HuggingFace Transformers (RoBERTa / DistilBERT)** and **Scikit-learn NLP models** with a **Django REST Framework** backend and a **React + Vite** frontend.

---

## Key Features

- **Headline & Article Verification (`UserCheckByTitle`, `News`):**
  - Primary transformer classification (`hamzab/roberta-fake-news-classification`) with automatic DistilBERT sentiment fallback and balanced linguistic pattern heuristics.
  - Serialized Naive Bayes / TF-IDF baseline models (`Backend - DRF/models/*.pkl`) for fast inference.
- **Live News Analysis & Category Browsing (`Livenews`):**
  - Fetch and evaluate live news feeds by category, plus article commenting and support submissions.
- **Interactive Fake News Quiz (`NewsQuiz`):**
  - Test user ability to spot misinformation using curated quiz datasets (`Backend - DRF/game_data/game_data.csv`).
- **JWT Authentication (`User`, `API`):**
  - User registration, login, token refresh, and token-blacklisted logout powered by `djangorestframework-simplejwt`.
- **Modern React Frontend (`Frontend - REACT`):**
  - Responsive multi-page UI built with React 19, Vite, Tailwind CSS, Bootstrap 5, Framer Motion, theme toggling, and seasonal snow effects.

---

## Project Structure

```text
├── Backend - DRF/
│   ├── API/                     # Auth & JWT endpoints (/api/user/)
│   ├── Core/                    # Django project settings & root URL routing
│   ├── Livenews/                # Live news classification, comments & support
│   ├── News/                    # Transformer & ML fake news detector engine
│   ├── NewsQuiz/                # Quiz API & quiz_data_loader management command
│   ├── User/                    # User models, serializers & auth views
│   ├── UserCheckByTitle/        # Title-based verification views & models
│   ├── game_data/               # Quiz CSV dataset
│   ├── models/                  # Pre-trained .pkl classifiers & vectorizers
│   └── manage.py
├── Frontend - REACT/
│   ├── src/
│   │   ├── pages/               # Landing, Home, Check By Title, Categories, Quiz, Auth
│   │   ├── components/          # Navbar, Header, Footer, Theme/Snow controls
│   │   ├── context/             # AuthProvider & ThemeProvider
│   │   └── axios Instance/      # Configured Axios API client
│   └── package.json
└── Sniff-AI-Powered-Fake-News-Detection-Platform.pptx
```

---

## API Overview

- **Auth (`/api/user/`):** `register/`, `login/`, `logout/`, `info/`, `token/`, `token/refresh/`, `protected-view/`
- **News & Tools (`/api/news/`):** `usercheck/title/`, `live/`, `quiz/`, `category/<category>/`, `news/<news_id>/comments/`, `comments/`, `contact-support/`

---

## Getting Started

### 1. Backend Setup (Django REST Framework)

```bash
cd "Backend - DRF"
python -m venv venv
# Activate venv (Windows: venv\Scripts\activate | macOS/Linux: source venv/bin/activate)
pip install django djangorestframework djangorestframework-simplejwt django-cors-headers transformers torch scikit-learn
python manage.py migrate
python manage.py quiz_data_loader
python manage.py runserver
```

### 2. Frontend Setup (React + Vite)

```bash
cd "Frontend - REACT"
npm install
npm run dev
```

Open the local Vite URL (typically `http://localhost:5173`) in your browser.

---

## Tech Stack

- **Backend & ML:** Python, Django 5.2, Django REST Framework, SimpleJWT, PyTorch, HuggingFace Transformers, Scikit-learn, SQLite
- **Frontend:** React 19, Vite, Tailwind CSS, Bootstrap 5, Framer Motion, React Hook Form, Zod, Axios
