# Doctor Appointment Booking System

A full-stack web application that allows users to register, login, view doctors, and book appointments.

---

## 🔧 Tech Stack

- **Backend:** Django Rest Framework
- **Frontend:** React.js
- **Authentication:** Token-based using JWT (Authorization: Bearer <token>)

---

## 🏁 Backend Setup (Django + DRF)

### Prerequisites

- Python 3.8+
- pip / venv


### Steps

1. Clone the repository

```bash
git clone https://github.com/govardhanob/clinic-project.git
cd clinic_oject
```

2. Create a virtual environment and install dependencies

```bash
python -m venv env
source env/bin/activate  # For Windows: env\Scripts\activate
pip install -r requirements.txt
```

3. Run migrations and start server

```bash
python manage.py migrate
python manage.py runserver
```

---

## 🚀 API Endpoints

| Method | Endpoint               | Description                       | Auth Required |
|--------|------------------------|-----------------------------------|---------------|
| POST   | `/register/`           | Register a new user               | ❌ No         |
| GET    | `/oken/`               | Log in                              ✅ Yes          |
| GET    | `/doctors/`            | List all doctors                  | ❌ No         |
| POST   | `/doctors/create/`     | Create a new doctor               | ✅ Yes        |
| GET    | `/appointments/`       | Get user's appointments           | ✅ Yes        |
| POST   | `/appointments/create/`| Create a new appointment          | ✅ Yes        |

### 🔐 Example JWT Header in Postman

```http
Authorization: Bearer <your_access_token>
```

### 🧪 Sample POST request to `/appointments/create/`

```json
{
  "patient_name": "John Doe",
  "age": 25,
  "appointment_date": "2025-08-10",
  "doctor": 1
}
```

---

## 🌐 Frontend Setup (React)

### Prerequisites

- Node.js (v18+)
- npm 

### Steps

1. Navigate to frontend directory

```bash
cd ../clinic_frontend
```

2. Install dependencies

```bash
npm install
```

3. Start the React app

```bash
npm start
```

4. The app will be available at `http://localhost:3000`

---

## 🖥️ Features

- User Registration and Login
- JWT Authentication
- Doctor Listing & Creation
- Appointment Booking
- View Appointments (only own)
- Token stored in `localStorage` and attached to `Authorization` headers

---

## 📬 Postman Collection

A Postman collection file is included in this repo as `postman_collection.json` for easy testing of all endpoints.

---

## 📂 Folder Structure

```
project/
│
├── backend/
│   ├── api/
│   ├── manage.py
│   └── ...
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── ...
│
└── postman_collection.json
```

---

## 🧑‍💻 Author

Built by [Govardhan]

---
