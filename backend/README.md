# Task Management API (Backend)

A secure, scalable, and fully documented REST API for a **Task Management System** featuring Role-Based Access Control (RBAC).

---

## 🚀 Key Features

*   **Secure Authentication**: JWT-based stateless authentication with secure `bcryptjs` password hashing.
*   **Role-Based Access Control (RBAC)**: Distinct permissions for `user` and `admin` roles.
    *   **User**: Can create, view, update, and delete their own tasks.
    *   **Admin**: Can view all tasks and delete any task in the system.
*   **Input Validation & Sanitization**: Implemented `express-validator` middleware to check inputs and prevent malicious data insertion.
*   **Error Handling**: Centralized, robust global error-handling middleware.
*   **API Versioning**: Scalable routing pattern using `/api/v1/...` versioning.
*   **API Documentation**: Automated Swagger OpenAPI 3.0 documentation.

---

## 🛠️ Tech Stack

*   **Runtime Environment**: Node.js
*   **Web Framework**: Express.js
*   **Database**: MongoDB with Mongoose ODM
*   **Documentation**: Swagger UI & Swagger JSDoc

---

## 📈 Scalability & Architecture Note

To transition this application from an intern-level project to a high-scale production system serving millions of users, we would implement the following scaling strategies:

### 1. Database Scaling & Caching (Redis)
*   **Caching**: Implement a **Redis** caching layer for high-read endpoints (e.g., retrieving tasks list). Instead of hitting MongoDB for every `GET /tasks` call, we check the Redis cache first, invalidating it only when tasks are created or updated.
*   **Indexing**: Add compound indexes on Mongoose schemas (e.g., indexing `createdBy` in the `Task` collection) to make lookups fast ($O(1)$) instead of slow collection scans ($O(N)$).

### 2. High Availability & Load Balancing (NGINX / AWS ALB)
*   **Horizontal Scaling**: Run multiple instances of the Node.js Express server inside independent containers.
*   **Reverse Proxy & Load Balancer**: Use an **NGINX** or AWS Application Load Balancer (ALB) to distribute incoming traffic evenly across our Express instances using a Round-Robin algorithm.

### 3. Containerization & Deployment (Docker & Kubernetes)
*   **Docker**: Package the backend and frontend into independent Docker images to ensure consistent runtime environments across development, testing, and production.
*   **Kubernetes (K8s)**: Use Kubernetes for container orchestration to enable **Auto-scaling** (spinning up more server pods when CPU/Memory limits are reached) and **Self-healing** (automatically restarting crashed pods).

### 4. Microservices Migration
*   As the application grows, we can break down the monolith into microservices:
    *   **Auth Service**: Handles registrations, logins, and token verifications.
    *   **Task Service**: Manages all task-related CRUD actions.
    *   This prevents a crash in the task manager from bringing down the user login system.

---

## 🚀 How to Run Locally

### Prerequisites
*   Node.js (v18+)
*   MongoDB Atlas Connection String

### Setup
1. Navigate to the backend directory:
    ```bash
    cd backend
    ```
2. Install dependencies:
    ```bash
    npm install
    ```
3. Create a `.env` file in the root of the `backend` folder and add:
    ```env
    PORT=5000
    MONGO_URI=mongodb+srv://<username>:<password>@cluster0.laas4qe.mongodb.net/task-management?retryWrites=true&w=majority
    JWT_SECRET=c337bddb356718bec0e1ea8eab61b56407172ce97a0ace412412f72c377ac320
    NODE_ENV=development
    ```
4. Start the server in development mode (with Nodemon):
    ```bash
    npm run dev
    ```

The server will run on `http://localhost:5000`. You can access the **Swagger Documentation** at `http://localhost:5000/api-docs`.
