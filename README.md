# Full-Stack Personal Portfolio Website

A responsive Full-Stack Personal Portfolio Website with a dynamic Admin Dashboard built using **React.js**, **Tailwind CSS**, **Node.js**, **Express.js**, and **MySQL**.

## Features
- **Public Website:** Home, About Me, Technical Skills, Education, Projects (with Project Details page), Services, Contact Form, and CV Download.
- **Admin Dashboard:** Secure JWT Authentication, Change Username & Password, Profile & CV Upload, Full CRUD for Skills, Education, Projects, Services, and Contact Message Management.
- **Security:** Bcrypt password hashing, parameterized SQL queries, protected admin routes, file upload validation, and rate limiting.

## Tech Stack
- **Frontend:** React.js (Vite), Tailwind CSS, React Router, Axios, Lucide Icons
- **Backend:** Node.js, Express.js, Multer, Bcrypt, JWT, Express Rate Limit
- **Database:** MySQL (XAMPP / phpMyAdmin)

## Setup Instructions
1. Import `database/my_portfolio.sql` into MySQL (`phpMyAdmin`).
2. Configure `backend/.env` and `frontend/.env`.
3. Backend:
   ```bash
   cd backend
   npm install
   node seedAdmin.js
   npm run dev