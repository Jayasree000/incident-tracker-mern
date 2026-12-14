# DevOps Incident Tracker (MERN Stack)

A full-stack incident management application built with **MongoDB, Express.js, React.js, and Node.js**. It helps engineering and DevOps teams log production incidents, assign severity levels, filter/search active issues, and track resolution status from **Open** to **Resolved**.

---

## Problem Statement & Features

During production outages or deployments, teams need a lightweight, centralized place to log incidents quickly without losing track of critical issues.

### Core Features
- **Live Summary Dashboard:** Real-time counts for Total, Open, In Progress, Resolved, and Active Critical incidents.
- **Create Incidents with Validation:** Client-side and server-side validation for title, affected service, severity (`Low`, `Medium`, `High`, `Critical`), reporter, and description.
- **Search & Multi-Filter:** Search by incident title or service name (case-insensitive) and filter by status or severity.
- **Workflow Status Updates:** Update incident status (`Open -> In Progress -> Resolved`) with instant UI updates and MongoDB persistence.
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
|-- backend/
|   |-- config/
|   |   +-- db.js               # MongoDB Atlas connection via Mongoose
|   |-- middleware/
|   |   +-- errorHandler.js     # Central error handling (ValidationError, CastError, 500)
|   |-- models/
|   |   +-- Incident.js         # Mongoose schema, enums, and field validations
|   |-- routes/
|   |   +-- incidents.js        # REST API endpoints (GET, POST, PATCH, DELETE)
|   |-- .env.example            # Environment variable template
|   |-- package.json
|   |-- server.js               # Express app entry point
|   +-- test-api.js             # Automated API endpoint verification script
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |   |-- FilterBar.jsx   # Search & status/severity filters
|   |   |   |-- IncidentForm.jsx# Controlled form with validation
|   |   |   |-- IncidentList.jsx# Incident cards, status dropdown, 2-step delete
|   |   |   +-- StatsBar.jsx    # Summary metrics cards
|   |   |-- services/
|   |   |   +-- api.js          # Fetch wrapper for backend REST API
|   |   |-- App.jsx             # Main application state & layout
|   |   +-- App.css             # Responsive dashboard styling
|   |-- .env.example
|   +-- package.json
|-- screenshots/
|   +-- dashboard.png
+-- .gitignore
