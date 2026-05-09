# Full Stack Authentication System

A full-stack authentication and user management system built using Node.js, Express.js, MongoDB, JWT, and Vanilla JavaScript.

This project includes secure user authentication, protected routes, password reset functionality using email verification, browser geolocation integration, and user profile management.

The project was created for learning and practicing real-world backend and frontend authentication workflows.

---

# Features

## Authentication
- User Signup
- User Login
- JWT Token Authentication
- Protected Routes
- Secure Password Hashing using bcrypt
- Logout Functionality

## User Management
- View User Profile
- Edit User Information
- Delete User Account
- Refresh and Update Current Location

## Password Reset System
- Forgot Password Flow
- Reset Password Link via Email
- Secure Reset Token Generation
- Reset Link Expiration Handling

## Geolocation Features
- Browser Geolocation API
- Reverse Geocoding using OpenStreetMap
- Dynamic Location Updates

## Frontend
- Responsive UI
- Authentication Pages
- Dashboard Interface
- Dropdown Profile Menu
- Dynamic DOM Updates

---

# Tech Stack

## Frontend
- HTML5
- CSS3
- Vanilla JavaScript

## Backend
- Node.js
- Express.js

## Database
- MongoDB
- Mongoose

## Authentication & Security
- JWT (jsonwebtoken)
- bcrypt
- crypto

## Email Service
- Nodemailer
- Gmail SMTP

## APIs Used
- Browser Geolocation API
- OpenStreetMap Reverse Geocoding API

---

# Folder Structure

```bash
project-root/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── userController.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   └── User.js
│
├── public/
│   ├── index.html
│   ├── signup.html
│   ├── login.html
│   ├── dashboard.html
│   ├── forgotPassword.html
│   ├── reset-password.html
│   ├── pageNotFound.html
│   │
│   ├── css/
│   └── js/
│
├── routes/
│   └── userRoutes.js
│
├── .env.example
├── .gitignore
├── package.json
├── server.js
│
└── README.md

Installation & Setup

1. Clone Repository
git clone YOUR_GITHUB_REPOSITORY_LINK
2. Navigate Into Project
cd YOUR_PROJECT_FOLDER
3. Install Dependencies
npm install
Required Packages

This project uses the following npm packages:

npm install express mongoose dotenv bcrypt jsonwebtoken crypto nodemailer

For development:

npm install --save-dev nodemon

Environment Variables

Create a .env file in the root directory.

You can refer to .env.example.

Example:

PORT=3000

HOST_LINK=http://localhost:3000/

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

TOKEN_EXPIRES_IN=1d

SMTP_USER=your_email@gmail.com

SMTP_PASS=your_gmail_app_password

Gmail SMTP Setup

This project uses Gmail SMTP for sending password reset emails.

To make it work:

1. Enable 2-Step Verification

Enable 2FA on your Google account.

2. Generate App Password

Generate a Gmail App Password and use it inside:

SMTP_PASS=your_app_password

Do NOT use your normal Gmail password.

MongoDB Setup

Install MongoDB locally or use MongoDB Atlas.

Local MongoDB default connection example:

MONGO_URI=mongodb://127.0.0.1:27017/authentication-system

Running The Project
Development Mode
npm run dev
Production Mode
npm start