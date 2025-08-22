const express = require("express");
const { check } = require("express-validator");
const {
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
} = require("../controllers/postControllers");
const auth = require("../middleware/auth");

const router = express.Router();

const postValidation = [
  check("title").notEmpty().withMessage("Title is required").trim().escape(),
  check("content")
    .notEmpty()
    .withMessage("Content is required")
    .trim()
    .escape(),
  check("author").notEmpty().withMessage("Author is required").trim().escape(),
];

router.get("/", auth, getPosts);
router.get("/:id", auth, getPost);
router.post("/", auth, postValidation, createPost);
router.put("/:id", auth, postValidation, updatePost);
router.delete("/:id", auth, deletePost);

module.exports = router;
