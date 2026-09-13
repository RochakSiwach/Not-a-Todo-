const express = require("express");
const todoRoutes = express.Router();
const {check} = require('express-validator')
const NotaTodo = require("../models/todoSchema");

// create todo
todoRoutes.post(
  "/api/not-a-todo",
  [
    check("title")
      .trim()
      .notEmpty()
      .withMessage("Input input in title")
      .isLength({ min: 3, max: 100 })
      .withMessage("Title must be atleast 2 characters long"),

    check("description")
      .trim()
      .isLength({ max: 1000 })
      .withMessage("Description must not exceed 1000 characters"),

    check("priority")
      .notEmpty()
      .withMessage("Input input in priority")
      .isIn(["low", "medium", "high", "urgent"])
      .withMessage("Invalid priority"),

    check("category").optional().isIn(["work", "personal", "study", "project"]),

    check("status")
      .optional()
      .isIn(["todo", "in-progress", "completed", "cancelled"]),

    check("startDate")
      .notEmpty()
      .withMessage("Start Data is required")
      .isISO8601()
      .withMessage("Invalid start date"),

    check("endDate")
      .notEmpty()
      .withMessage("End Date is required")
      .isISO8601()
      .withMessage("Invalid end date"),

    check("reminder")
      .optional()
      .isIn(["Doesn't repeat", "daily", "weekly", "monthly"])
      .withMessage("Invalid reminder"),
  ],
  async (req, res) => {
    console.log(req.url, req.method);

    try {
      const {
        title,
        description,
        priority,
        category,
        status,
        startDate,
        endDate,
        reminder
      } = req.body;
      const todos = await NotaTodo.create({
        title,
        description,
        priority,
        category,
        status,
        startDate,
        endDate,
        reminder
      });

      return res.status(201).json({
        success: true,
        message: "Todo created successfully",
        data: todos,
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });
    }
  },
);

// get all todo
todoRoutes.get("/api/not-a-todo", async () => {});

// get single todo
todoRoutes.get("/api/not-a-todo/:id", async () => {});

// update todo
todoRoutes.patch("/api/not-a-todo/:id", async () => {});

// delete todo
todoRoutes.delete("/api/not-a-todo/:id", async () => {});

module.exports = todoRoutes;
