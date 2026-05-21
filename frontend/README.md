# Task Management System (Frontend)

A sleek, modern, and highly responsive React interface built with **Vite** and **Tailwind CSS v4** to interact with the Task Management REST API.

---

## 🎨 Key Pages & Features

*   **Registration (`/register`)**: Standard registration form. Roles are strictly designated as `user` to maintain security.
*   **Login (`/login`)**: Secure sign-in to retrieve a JSON Web Token (JWT).
*   **Dashboard (`/dashboard`)**: The primary interface for task operations.
    *   **User View**: View and manage (create, delete) only their own tasks.
    *   **Admin View**: Elevated privileges showing tasks created by all users alongside creator details and delete buttons.
*   **Axios Client Interceptors**: Automatic extraction of JWT tokens from local storage and safe injection into the HTTP `Authorization: Bearer <token>` header for all protected API calls.
*   **Modern Design**: Sleek typography, responsive flex/grid layouts, micro-interactive transitions, and glassmorphic card patterns.

---

## 🛠️ Technology Stack

*   **Framework**: React (v19)
*   **Build Tool**: Vite (v8)
*   **Styling**: Tailwind CSS v4 (`@tailwindcss/vite` integration)
*   **HTTP Client**: Axios (v1)
*   **Routing**: React Router DOM (v7)

---

## 🚀 How to Run Locally

### Prerequisites
*   Node.js (v18+)
*   The Backend server running on `http://localhost:5000`

### Setup & Run
1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```

The React app will be live at `http://localhost:5173`. Open it in your web browser to start creating and managing tasks!
