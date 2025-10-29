# gursahib-django-react

A runnable example of a small Django REST API and a React single-page app.

---

## Overview

* **Backend:** Django.
* **Frontend:** React (Create React App structure) that uses `fetch` to call the API.
* **Key business rules:** Two groups (`Primary`, `Secondary`). Item names must be unique *within* the same group (enforced by DB constraint + validation).

---
### Running the frontend

```
cd frontend
npm install
REACT_APP_API_URL=http://localhost:8000/api npm start
```

By default the frontend runs on `http://localhost:3000` and will call the backend at `http://localhost:8000/api`