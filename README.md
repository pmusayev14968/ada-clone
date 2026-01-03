# Frontend Final Project — ADA University Website Clone
(React + JSON Server)

## Project Overview
This project is a functional replica (improved version) of the official ADA University website  
https://www.ada.edu.az/en

The purpose of this project is to demonstrate frontend development skills using React, client-side routing, REST-style APIs with json-server, and modern UI/UX practices.

The project follows all core requirements and the 4-week milestone plan provided in the course instructions.

---

## 🛠 Technologies Used
- React 18
- React Router v6
- Vite
- JSON Server
- JavaScript (ES6+)
- HTML5 / CSS3
- Fetch API
- Git & GitHub

---

##  Project Structure
src/
├── components/
│ ├── Navbar.jsx
│ ├── Footer.jsx
│ ├── Card.jsx
│ └── Layout.jsx
├── pages/
│ ├── HomePage.jsx
│ ├── AboutPage.jsx
│ ├── ProgramsPage.jsx
│ ├── ProgramDetailPage.jsx
│ ├── NewsPage.jsx
│ ├── NewsDetailPage.jsx
│ ├── EventsPage.jsx
│ ├── EventDetailPage.jsx
│ ├── FacultiesPage.jsx
│ └── AdmissionsPage.jsx
├── App.jsx
├── main.jsx
└── index.css

backend/
└── db.json

yaml
Kodu kopyala

---

##  Backend API (JSON Server)
The backend is powered by json-server and runs locally.

Base URL:
http://localhost:3001

markdown
Kodu kopyala

Available API endpoints:
- `/programs`
- `/news`
- `/events`
- `/faculties`
- `/admissions`

Example requests:
GET http://localhost:3001/programs
GET http://localhost:3001/news/1
GET http://localhost:3001/events/2


---

##  How to Run the Project

### Install dependencies
```bash
npm install
```

### Run the frontend
```bash
npm run dev
```
Frontend will be available at: **http://localhost:5173**

### Run the backend (JSON Server)
Open a **new terminal window** and run one of these commands depending on your current directory:

**If you're in the project root:**
```bash
npx json-server --watch backend/db.json --port 3001
```

**If you're inside the `/backend` directory:**
```bash
npx json-server --watch db.json --port 3001
```

Backend API will run at: **http://localhost:3001**

> **Note:** Make sure json-server is running before using the admin panel or viewing pages that fetch data.
#Features Implemented
Multi-page website using React Router

Dynamic data fetching from json-server

Programs, News, Events listing and detail pages

Reusable UI components (Navbar, Footer, Cards)

Responsive design (desktop & mobile)

Dark / Light mode with persistence using localStorage

Loading and error states for API requests

Clean and modular project structure

**Admin Panel** - Full CRUD interface for managing content (Programs, Faculties, News, Events, Admissions)

#Weekly Milestone Summary
Week 1 — Setup & Basics
React project initialized

JSON Server configured

Basic folder structure created

Header, footer, and placeholder pages implemented

Week 2 — Routing & UI
React Router v6 setup

Main pages implemented

Reusable components created

Data fetching integrated

Week 3 — Dynamic Content
Programs, News, and Events populated dynamically

Detail pages implemented

Search and filtering functionality added

Theme persistence implemented

Week 4 — Final Polish
UI and UX improvements

Responsive layout fixes

Bug fixes

Final documentation completed

# Demo Video
A short demo video (5–10 minutes) demonstrating:

Navigation between pages

Dynamic data loading from JSON Server

Dark / Light mode switching

Overall UI and functionality

Demo video link:
ADD DEMO VIDEO LINK HERE
# Screenshots
(Screenshots of Home, Programs, News, and Events pages can be added here)

#Final Notes
This project satisfies all core requirements of the assignment.
The focus was placed on functionality, clean structure, and usability.