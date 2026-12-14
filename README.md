# DevOps Incident Tracker (MERN Stack)

A full-stack incident management application built with **MongoDB, Express.js, React.js, and Node.js**. It helps engineering and DevOps teams log production incidents, assign severity levels, filter/search active issues, and track resolution status from **Open** to **Resolved**.

---

## Problem Statement & Features

During production outages or deployments, teams need a lightweight, centralized place to log incidents quickly without losing track of critical issues.

### Core Features
- **Live Summary Dashboard:** Real-time counts for Total, Open, In Progress, Resolved, and Active Critical incidents.
- **Create Incidents with Validation:** Client-side and server-side validation for title, affected service, severity (`Low`, `Medium`, `High`, `Critical`), reporter, and description.
- **Search & Multi-Filter:** Search by incident title or service name (case-insensitive) and filter by status or severity.
- **Workflow Status Updates:** Update incident status (`Open` â†’ `In Progress` â†’ `Resolved`) with instant UI updates and MongoDB persistence.
- **Safe Deletion:** Two-step delete confirmation to prevent accidental removal.
- **Centralized Error Handling:** Clean JSON error responses for validation errors (`400`), malformed IDs (`400`), and missing records (`404`).

---

## Technologies Used

- **Frontend:** React.js (Vite), CSS3, Fetch API
- **Backend:** Node.js, Express.js (v5)
- **Database:** MongoDB Atlas with Mongoose ODM
- **Tooling & Testing:** Postman, Node.js API verification script (`test-api.js`), Code0 VS Code Extension

---

## Application Architecture

```text
incident-tracker-mern/
â”œâ”€â”€ backend/
â”‚   â”œâ”€â”€ config/
â”‚   â”‚   â””â”€â”€ db.js               # MongoDB Atlas connection via Mongoose
â”‚   â”œâ”€â”€ middleware/
â”‚   â”‚   â””â”€â”€ errorHandler.js     # Central error handling (ValidationError, CastError, 500)
â”‚   â”œâ”€â”€ models/
â”‚   â”‚   â””â”€â”€ Incident.js         # Mongoose schema, enums, and field validations
â”‚   â”œâ”€â”€ routes/
â”‚   â”‚   â””â”€â”€ incidents.js        # REST API endpoints (GET, POST, PATCH, DELETE)
â”‚   â”œâ”€â”€ .env.example            # Environment variable template
â”‚   â”œâ”€â”€ package.json
â”‚   â”œâ”€â”€ server.js               # Express app entry point
â”‚   â””â”€â”€ test-api.js             # Automated API endpoint verification script
â”œâ”€â”€ frontend/
â”‚   â”œâ”€â”€ src/
â”‚   â”‚   â”œâ”€â”€ components/
â”‚   â”‚   â”‚   â”œâ”€â”€ FilterBar.jsx   # Search & status/severity filters
â”‚   â”‚   â”‚   â”œâ”€â”€ IncidentForm.jsx# Controlled form with validation
â”‚   â”‚   â”‚   â”œâ”€â”€ IncidentList.jsx# Incident cards, status dropdown, 2-step delete
â”‚   â”‚   â”‚   â””â”€â”€ StatsBar.jsx    # Summary metrics cards
â”‚   â”‚   â”œâ”€â”€ services/
â”‚   â”‚   â”‚   â””â”€â”€ api.js          # Fetch wrapper for backend REST API
â”‚   â”‚   â”œâ”€â”€ App.jsx             # Main application state & layout
â”‚   â”‚   â””â”€â”€ App.css             # Responsive dashboard styling
â”‚   â”œâ”€â”€ .env.example
â”‚   â””â”€â”€ package.json
â”œâ”€â”€ screenshots/
â”‚   â””â”€â”€ dashboard.png
â””â”€â”€ .gitignore
