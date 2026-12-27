# EduSight — AI-Based Drop-Out Prediction and Counseling System

A frontend-only college management dashboard built with React, Vite, React Router, CSS, and Lucide React. It includes a demo login, student records, editable attendance and marks, illustrative dropout-risk estimates, counseling cases, and sample analytics.

## Requirements

- Node.js 18 or newer
- npm

## Install and run

From the project directory:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). The login is a frontend demo: use any valid email and a password, choose a role, and sign in. No authentication is performed.

## Available scripts

```bash
npm run dev      # Start the Vite development server
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run Oxlint
```

## Demo scope

- Sample student and counseling records are stored in frontend memory only.
- Attendance and marks can be edited during the current page session; new student and counseling referral forms are also local demo interactions.
- CSV export downloads the current sample student list.
- Dropout-risk values and reports are illustrative UI data, not predictions from a trained or validated AI model.
- There is no backend, database, or persistent storage.
