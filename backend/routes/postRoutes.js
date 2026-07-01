const express = require("express");
const router = express.Router();

console.log("✅ postRoutes.js loaded");

const protect = require("../middleware/authMiddleware");

const {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
} = require("../controllers/postController");

router.post("/", protect, createPost);

router.get("/", getPosts);

// ⭐ New Route
router.get("/:id", getPostById);

router.put("/:id", protect, updatePost);

router.delete("/:id", protect, deletePost);

module.exports = router;