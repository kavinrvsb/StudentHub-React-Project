# StudentHub – Student Registration & Management System

A responsive React application for registering and managing student records.

## Features
- Dashboard with student statistics
- Add, edit and delete student records
- Search by name, email, course or student ID
- Filter by course and status
- Client-side form validation and duplicate-email prevention
- CSV export
- Browser LocalStorage persistence
- Responsive light dashboard layout

## Tech stack
React, Vite, JavaScript, CSS and Lucide React.

## Run locally
1. Install Node.js (LTS).
2. Extract this project and open the folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL shown in the terminal.

## Build
Run `npm run build`. The production output is created in `dist/`.

## Deployment
Push the project to GitHub, then import the repository into Vercel. Use the default Vite settings: build command `npm run build`, output directory `dist`.

## Data note
This demo stores records in the current browser using LocalStorage. It does not use a backend or shared database. Sample student records are fictional.
