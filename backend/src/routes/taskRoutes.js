const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
const { protect } = require("../middleware/authMiddleware");
const { validateRequest } = require("../middleware/validationMiddleware");

/**
 * @swagger
 * tags:
 *   name: Tasks
 *   description: Task management operations
 */

// All task routes are protected
router.use(protect);

/**
 * @swagger
 * /tasks:
 *   get:
 *     summary: Get all tasks (Admins see all, Users see their own)
 *     tags: [Tasks]
 *     responses:
 *       200:
 *         description: List of tasks
 *   post:
 *     summary: Create a new task
 *     tags: [Tasks]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [pending, in-progress, completed]
 *     responses:
 *       201:
 *         description: Task created successfully
 */
router.route("/")
  .get(getTasks)
  .post(
    [
      body("title").trim().notEmpty().withMessage("Task title is required"),
      body("description").trim().notEmpty().withMessage("Task description is required"),
      body("status").optional().isIn(["pending", "in-progress", "completed"]).withMessage("Invalid status value"),
      validateRequest,
    ],
    createTask
  );

/**
 * @swagger
 * /tasks/{id}:
 *   get:
 *     summary: Get a single task by ID
 *     tags: [Tasks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task details
 *       404:
 *         description: Task not found
 *   put:
 *     summary: Update a task
 *     tags: [Tasks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *     responses:
 *       200:
 *         description: Task updated successfully
 *   delete:
 *     summary: Delete a task
 *     tags: [Tasks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task deleted successfully
 */
router.route("/:id")
  .get(getTask)
  .put(
    [
      body("title").optional().trim().notEmpty().withMessage("Task title cannot be empty"),
      body("description").optional().trim().notEmpty().withMessage("Task description cannot be empty"),
      body("status").optional().isIn(["pending", "in-progress", "completed"]).withMessage("Invalid status value"),
      validateRequest,
    ],
    updateTask
  )
  .delete(deleteTask);

module.exports = router;
