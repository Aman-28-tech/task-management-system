# Task Management System (Full-Stack)

This is a complete, production-ready Full-Stack Task Management System built as a project assignment. It features a secure REST API with Role-Based Access Control (RBAC) and a modern React UI.

---

## 📂 Project Structure

This is a monorepo consisting of:

*   **[`backend/`](./backend)**: Node.js, Express, MongoDB Atlas, and Swagger UI API documentation.
*   **[`frontend/`](./frontend)**: React, Vite, Tailwind CSS v4, and Axios for stateless state routing and dashboard management.

For specific instructions, configurations, and scripts, please refer to the README files in their respective folders:
*   [Backend README](./backend/README.md)
*   [Frontend README](./frontend/README.md)

---

## ⚡ Quick Start

### 1. Prerequisites
Ensure you have the following installed on your machine:
*   [Node.js](https://nodejs.org/) (v18+)
*   [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) or a running local MongoDB instance.

### 2. Launch the Backend Server
Navigate to the `backend` folder, set up your `.env` file, and start the development server:
```bash
cd backend
npm install
npm run dev
```
*The server will start on `http://localhost:5000` and Swagger docs will be available at `http://localhost:5000/api-docs`.*

### 3. Launch the Frontend UI
Navigate to the `frontend` folder and start the Vite dev server:
```bash
cd frontend
npm install
npm run dev
```
*The React app will be live at `http://localhost:5173`.*

---

## 🔒 Security & Architecture Standards
*   **Role-Based Access Control (RBAC)**: Enforced via Express middleware. Admins have oversight (view all, delete any), while Users have strict resource ownership.
*   **JWT Authentication**: Stateless, signed using a secure 256-bit secret key.
*   **Mass Assignment Protection**: Secured registration controller to prevent privilege escalation.
*   **Input Sanitization**: Enabled request schema validation using `express-validator`.
*   **Centralized Error Handling**: Express global error middleware with clean JSON response shapes.
