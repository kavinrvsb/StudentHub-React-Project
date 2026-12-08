# StudentHub — Week 3 Student Management REST API

A beginner-friendly REST API built with **Node.js, Express.js and MySQL**. It provides student registration and CRUD operations, input validation, search/filter support, and a ready-to-import Postman collection.

## 1. Requirements

- Node.js 18 or newer
- MySQL 8+ or XAMPP with MySQL/MariaDB
- Postman
- VS Code (recommended)

## 2. Project setup

Open this folder in VS Code, then run:

```bash
npm install
```

Create your environment file by copying `.env.example` to `.env`:

**Windows PowerShell**
```powershell
Copy-Item .env.example .env
```

Edit `.env` and enter your MySQL username/password if needed. Never upload `.env` to GitHub.

## 3. Create the database

### Option A — phpMyAdmin / XAMPP
1. Start **MySQL** from the XAMPP Control Panel.
2. Open `http://localhost/phpmyadmin`.
3. Select the **SQL** tab.
4. Copy and run the complete contents of `database/schema.sql`.

### Option B — MySQL Workbench
1. Connect to your local MySQL server.
2. Open `database/schema.sql`.
3. Execute the script.

The script creates the `studenthub` database and `students` table. It also inserts two optional demo records.

## 4. Start the API

```bash
npm run dev
```

If successful, the terminal should show a database connection message and:

```text
StudentHub API running at http://localhost:5000
```

Open `http://localhost:5000` or `http://localhost:5000/api/health` in your browser.

## 5. API endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| POST | `/api/students` | Register a student |
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve one student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

### Create / update request body

```json
{
  "full_name": "Kavin Demo",
  "email": "kavin.demo@example.com",
  "phone": "9876543210",
  "course": "B.Tech IT",
  "year_of_study": 3,
  "department": "Information Technology",
  "address": "Karur"
}
```

Required fields: `full_name`, `email`, `phone`, `course`, `year_of_study`, `department`. `address` is optional.

### Search and filters

- `/api/students?search=kavin` searches name, email and phone.
- `/api/students?department=Information%20Technology` filters by department.
- `/api/students?course=B.Tech%20IT` filters by course.
- You can combine query parameters.

## 6. Test using Postman

1. Open Postman.
2. Choose **Import**.
3. Select `postman/StudentHub-Week3.postman_collection.json`.
4. Run **Health Check** first.
5. Run **Create Student**, then copy the returned `data.id`.
6. Set the collection variable `studentId` to that ID.
7. Test Get All, Get by ID, Update and Delete.

For Create and Update, use `Body → raw → JSON`.

## 7. Common errors

- **ECONNREFUSED:** Start MySQL in XAMPP/Workbench and check `DB_HOST` / `DB_PORT`.
- **Access denied:** Verify `DB_USER` and `DB_PASSWORD` in `.env`.
- **Unknown database:** Run `database/schema.sql`.
- **Email already exists (409):** Use a different email; email is unique.
- **Port already in use:** Change `PORT` in `.env`, for example `PORT=5001`.

## 8. GitHub upload

Do not upload `node_modules` or `.env`.

```bash
git init
git add .
git commit -m "Build StudentHub Week 3 REST API"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

If the repository already has Git initialized, do not run `git init` or add the remote again. Commit and push the changes instead.

## 9. Connecting the Week 2 React frontend

The frontend can call this API using `fetch` or Axios. For local development, the API base URL is `http://localhost:5000/api`. Configure the frontend's API base URL rather than storing student records only in LocalStorage.

## Learning outcomes

- Building REST endpoints with Express
- Using MySQL connection pooling and parameterized queries
- Implementing CRUD operations
- Validating request data
- Handling common database/API errors
- Testing APIs with Postman

**Note:** This is an educational project starter. It does not include authentication or role-based access control. Add those before using it with real student data.
