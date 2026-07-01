const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  addComment,
  getComments,
  deleteComment,
} = require("../controllers/commentController");

// Add Comment
router.post("/:postId", protect, addComment);

// Get Comments of a Post
router.get("/:postId", getComments);

// Delete Comment
router.delete("/:id", protect, deleteComment);

module.exports = router;