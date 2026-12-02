const express = require("express");
const {
  allProductsController,
  createNewProduct,
  deleteProduct,
} = require("./products.controller");

const router = express.Router();

router.get("/all", allProductsController);

router.post("/create", createNewProduct);


router.delete("/:id", deleteProduct)

module.exports = router;
