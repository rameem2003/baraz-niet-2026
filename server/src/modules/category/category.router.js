const express = require("express");
const {
  createCategory,
  allCategory,
  updateCategory,
  deleteCategory,
} = require("./category.controller");

const router = express.Router();

router.get("/all", allCategory);
router.post("/create", createCategory);
router.patch("/:id", updateCategory);
router.delete("/:id", deleteCategory);

module.exports = router;
