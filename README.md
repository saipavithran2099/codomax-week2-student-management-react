# Week 2 — Student Registration & Management App (React.js)

A modular React.js application for registering, viewing, searching, filtering, editing, and deleting student records with field-level validation and `localStorage` persistence.

## Features Implemented
- **Student Registration Form** with controlled React state & validation (Roll No, Full Name, Email, 10-digit Phone, Department, Semester, CGPA, Academic Status)
- **Duplicate Protection** preventing duplicate Roll Numbers or Email addresses
- **Live Search & Filters** by name, roll number, email, department, plus sorting by newest, name, CGPA, or roll number
- **Edit & Update Flow** populating form state with existing student details
- **Delete Confirmation Modal** preventing accidental deletion
- **Student Detail Modal** for inspecting full records
- **Responsive Design** with desktop data table and mobile card layout

## Component Architecture (Props & State)
- `App.jsx` — Root state, `localStorage` persistence, filtering/sorting, and CRUD handlers
- `Navbar.jsx` — Header receiving `totalStudents` and `onResetSample` props
- `StatsGrid.jsx` — Computes live analytics from `students` prop
- `StudentForm.jsx` — Controlled registration/update form with validation
- `SearchFilterBar.jsx` — Controlled search, filter, and sort inputs
- `StudentList.jsx` — Desktop table and mobile card renderer
- `StudentDetailModal.jsx` & `ConfirmModal.jsx` — Interactive dialogs

## Run Locally
```bash
npm install
npm run dev
```

## Run Tests & Build
```bash
npm test
npm run build
```
