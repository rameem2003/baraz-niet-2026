const express = require("express");
const {
  allProductsController,
  createNewProduct,
  deleteProduct,
  updateProduct,
} = require("./products.controller");
const createFileUploadMiddleware = require("../../middlewares/fileupload");

let upload = createFileUploadMiddleware("product");

const router = express.Router();

router.get("/all", allProductsController);

router.post("/create", upload.single("image"), createNewProduct);

router.put("/:id", updateProduct);

router.delete("/:id", deleteProduct);

module.exports = router;
