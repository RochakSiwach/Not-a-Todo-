const express = require("express");
const todoRoutes = express.Router();
const { check, validationResult } = require("express-validator");
const NotaTodo = require("../models/todoSchema");
const { default: mongoose } = require("mongoose");
const { isAuth } = require("../middleware/authMiddleware");

// create todo
todoRoutes.post(
  "/api/not-a-todo", isAuth,
  [
    check("title")
      .trim()
      .notEmpty()
      .withMessage("Input input in title")
      .isLength({ min: 1, max: 100 })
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

    check("category")
      .optional()
      .isIn(["work", "personal", "study", "project"]),

    check("status")
      .optional()
      .isIn(["todo", "in-progress", "completed"]),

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

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
      const {
        title,
        description,
        priority,
        category,
        status,
        startDate,
        endDate,
        reminder,
      } = req.body;
      const todos = await NotaTodo.create({
        title,
        description,
        priority,
        category,
        status,
        startDate,
        endDate,
        reminder,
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
todoRoutes.get("/api/not-a-todo", isAuth, async (req, res) => {
  console.log(req.url, req.method);

  try {
    const todos = await NotaTodo.find();

    if (todos.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No Todos Found",
        count: 0,
        data: [],
      });
    }

    return res.status(200).json({
      success: true,
      message: "Todos fetched successfully",
      count: todos.length,
      data: todos,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

// todoRoutes.get("/api/not-a-todo", isAuth, async (req, res) => {
//   console.log(req.url, req.body);

//   try {
//     const page =
//       req.query.page === undefined ? 1 : Number.parseInt(req.query.page, 10);

//     const limit =
//       req.query.limit === undefined ? 20 : Number.parseInt(req.query.limit, 10);

//     if (Number.isNaN(page) || page < 1) {
//       return res.status(400).json({
//         success: false,
//         error: {
//           code: "INVALID_PAGE",
//           message: "Page must be a positive number.",
//         },
//       });
//     }

//     if (Number.isNaN(limit) || limit < 1 || limit > 100) {
//       return res.status(400).json({
//         success: false,
//         error: {
//           code: "INVALID_LIMIT",
//           message: "Limit must be between 1 and 100.",
//         },
//       });
//     }

//     const skip = (page - 1) * limit;

// const todos = await NotaTodo.find()
//   .sort({ _id: 1 })
//   .skip(skip)
//   .limit(limit);

//     if (todos.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "No Todo Found.",
//         count: 0,
//         data: [],
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       message: "Todos fetched successfully",
//       count: todos.length,
//       data: todos,
//     });
//   } catch (error) {
//     console.log("Something went wrong");
//     return res.status(501).json({
//       success: false,
//       message: "Internal server error",
//     });
//   }
// });

// get single todo
todoRoutes.get("/api/not-a-todo/:id", isAuth, async (req, res) => {
  console.log(req.url, req.method);

  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Todo Id",
      });
    }
    const todo = await NotaTodo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Todo fetched successfully",
      data: todo,
    });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

// update todo
todoRoutes.patch("/api/not-a-todo/:id", isAuth, async (req, res) => {
  console.log(req.url, req.method);

  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Todo id",
      });
    }

    const todo = await NotaTodo.findByIdAndUpdate(req.params.id, req.body, {
      // Updated document return karega.
      returnDocument: "after",

      // Schema validation bhi check karega.
      runValidators: true,
    });

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Todo updated successfully",
      data: todo,
    });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

// delete todo
todoRoutes.delete("/api/not-a-todo/:id", isAuth, async (req, res) => {
  console.log(req.url, req.method);

  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Todo id",
      });
    }

    const todo = await NotaTodo.findByIdAndDelete(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Todo deleted successfully",
      data: todo,
    });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

module.exports = todoRoutes;
