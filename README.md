# gursahib-django-react

A runnable small Django REST API and a React single-page app.

---

## Overview

* **Backend:** Django, Django REST framework.
* **Frontend:** React, Chakra UI

---

## Setup the system
1. Download and install Node.js: https://nodejs.org/en/download
2. Confirm Node.js is installed in the system
```
node -v
```
3. Make sure to have python installed in the system
```
python --version
```

---

## Running the frontend

```
cd frontend
npm install
npm start
```

By default, the frontend runs on `http://localhost:3000` and will call the backend at `http://localhost:8000/api`

---

## Running the backend
1. Install and activate a virtual env
```
cd gursahib-django-react/backend
python -m venv venv
source venv/bin/activate or venv/Scripts/activate
```
2. Install Django and other requirements
```
pip install -r requirements.txt
```
3. Setup migrations
```
python manage.py makemigrations
python manage.py migrate
```
4. Run
```
python manage.py runserver
```

---

## Running the tests
```
cd backend
python manage.py test items
```

---

## APIs
1. GET /api/items/: List all items.
2. POST /api/items/: Create a new item.
3. PATCH /api/items/{id}/: Update an existing item.
4. GET /api/items/{id}/: Get a specific item by its ID.
5. GET /api/groups/: Get the list of groups
