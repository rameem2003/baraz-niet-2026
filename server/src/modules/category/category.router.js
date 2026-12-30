const express = require("express");
const {
  createCategory,
  allCategory,
  updateCategory,
  deleteCategory,
} = require("./category.controller");
const auth = require("../../middlewares/auth");
const { admin } = require("../../middlewares/rbac");

const router = express.Router();

router.get("/all", allCategory);
router.post("/create", auth, admin, createCategory);
router.patch("/:id", auth, admin, updateCategory);
router.delete("/:id", auth, admin, deleteCategory);

module.exports = router;
