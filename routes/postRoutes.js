const express = require("express");
const { check } = require("express-validator");
const {
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
} = require("../controllers/postControllers");

const router = express.Router();

const postValidation = [
  check("title").notEmpty().withMessage("Title is required").trim,
  check("content").notEmpty().withMessage("Content is required").trim(),
  check("author").notEmpty().withMessage("Author is required").trim(),
];

router.get("/", getPosts);
router.get("/:id", getPost);
router.post("/", postValidation, createPost);
router.put("/:id", postValidation, updatePost);
router.delete("/:id", deletePost);

module.exports = router;
