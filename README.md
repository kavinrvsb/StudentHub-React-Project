# StudentHub — Full Stack Student Management System

A responsive full-stack student management application built with React, Vite, Node.js, Express and MySQL.

## Features

- Overview dashboard with live totals, course distribution and recent registrations
- Create, read, update and delete student records
- Search by name, email or phone
- Filter by department and course
- Form validation and clear API error messages
- Responsive desktop, tablet and mobile layout
- MySQL persistence through a REST API
- Postman collection for API testing

## Project structure

```text
StudentHub-Week4-Full-Stack/
├── frontend/                 # React + Vite application
├── backend/                  # Express REST API
│   ├── database/schema.sql
│   ├── postman/
│   └── src/
└── README.md
```

## Requirements

- Node.js 18 or newer
- MySQL 8+ (XAMPP MySQL/MariaDB can also work)
- npm
- VS Code (recommended)

## 1. Configure MySQL

### XAMPP
1. Open XAMPP Control Panel and start **MySQL**.
2. Visit `http://localhost/phpmyadmin`.
3. Select the **SQL** tab.
4. Run the contents of `backend/database/schema.sql`.

### MySQL Workbench
1. Connect to your local MySQL server.
2. Open `backend/database/schema.sql`.
3. Execute the script.

The script creates the `studenthub` database and `students` table, and inserts a few clearly labelled demo records.

## 2. Configure and run the backend

Open a terminal in the `backend` folder:

```bash
npm install
```

Copy `.env.example` to `.env`.

**Windows PowerShell:**
```powershell
Copy-Item .env.example .env
```

Edit `backend/.env` and set your MySQL details. For example, if your local root account has no password:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=studenthub
```

If MySQL requires a password, enter it after `DB_PASSWORD=`. Do not include quotes unless your password itself contains them. Never upload `.env` to GitHub.

Start the API:

```bash
npm run dev
```

The backend starts at `http://localhost:5000`. Check `http://localhost:5000/api/health`.

## 3. Configure and run the frontend

Open a second terminal in the `frontend` folder:

```bash
npm install
```

Create a `.env` file in `frontend` (optional for local development):

```env
VITE_API_URL=http://localhost:5000/api
```

Start React:

```bash
npm run dev
```

Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

**Keep both terminals running:** one for the backend and one for the frontend.

## 4. API endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | API health |
| GET | `/students` | List students; supports `search`, `department`, `course` |
| GET | `/students/:id` | Get one student |
| POST | `/students` | Create student |
| PUT | `/students/:id` | Update student |
| DELETE | `/students/:id` | Delete student |

## 5. Test with Postman

1. Open Postman and choose **Import**.
2. Import `backend/postman/StudentHub-Week4.postman_collection.json`.
3. Run Health Check.
4. Run Create Student, then use the returned ID for Get, Update and Delete requests.
5. The collection includes list/search requests as well.

## 6. Common issues

- **Access denied for user root:** Set the correct `DB_PASSWORD` in `backend/.env`.
- **ECONNREFUSED:** Start MySQL and check host/port.
- **Unknown database:** Run `backend/database/schema.sql`.
- **Port 5000 in use:** Change `PORT` in `backend/.env` and update `VITE_API_URL` in the frontend.
- **Frontend says API unavailable:** Ensure the backend terminal is running and `VITE_API_URL` points to it.
- **Duplicate email:** Each student email must be unique.

## 7. GitHub

Do not upload either `node_modules/` or `.env`.

If using an existing repository, copy the `frontend` and `backend` folders into the repository and preserve your existing history. Commit with:

```text
Complete Week 4 Full Stack StudentHub integration
```

## 8. Deployment notes

- Frontend can be deployed to Vercel. Set `VITE_API_URL` to your deployed backend URL plus `/api`.
- Backend needs a Node.js hosting provider and a reachable MySQL database. Vercel static frontend hosting alone does not host this Express server.
- Configure `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `CORS_ORIGIN` and `PORT` as environment variables on the backend host.
- Do not expose database credentials in frontend environment variables.

## Data and security note

This is an educational project starter. Demo names and email addresses are fictional. It does not include login/authentication or role-based access control. Use synthetic data during demos; do not store real student personal data on a public demo without appropriate security, consent and access controls.
