const express = require("express");

const {
  createFeedback,
  getAllFeedback,
  getSingleFeedback,
  updateFeedback,
  deleteFeedback
} = require("../controllers/feedbackController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createFeedback);

router.get("/", getAllFeedback);

router.get("/:id", getSingleFeedback);

router.put("/:id", protect, updateFeedback);

router.delete("/:id", protect, deleteFeedback);

module.exports = router;