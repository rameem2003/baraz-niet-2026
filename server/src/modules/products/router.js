const express = require("express");
const {
  allProductsController,
  createNewProduct,
  deleteProduct,
  updateProduct,
} = require("./products.controller");
const createFileUploadMiddleware = require("../../middlewares/fileupload");
const auth = require("../../middlewares/auth");
const { admin } = require("../../middlewares/rbac");

let upload = createFileUploadMiddleware("product");

const router = express.Router();

router.get("/all", allProductsController);

router.post("/create", auth, admin, upload.single("image"), createNewProduct);

router.put("/:id", auth, admin, updateProduct);

router.delete("/:id", auth, admin, deleteProduct);

module.exports = router;
