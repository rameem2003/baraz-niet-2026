// const products = require("../../../data/products");

const productModel = require("./product.model");

// module.exports = products;

const allProductsController = async (req, res) => {
  let allProducts = await productModel.find();

  res.status(200).send({
    success: true,
    message: "All Products Fetched",
    data: allProducts,
  });
};

const createNewProduct = async (req, res) => {
  let data = req.body;

  let newProduct = productModel({
    name: data.name,
    price: data.price,
    stock: data.stock,
  });

  await newProduct.save();

  res.status(201).send({
    success: true,
    message: "Created New Product",
    data: newProduct,
  });
};

const deleteProduct = async (req, res) => {
  let { id } = req.params;

  //  let targetData = await productModel.findOneAndDelete({price: 500})
  let targetData = await productModel.findByIdAndDelete(id);

  res.status(200).send({
    success: true,
    message: "Product is deleted",
    data: targetData,
  });
};

module.exports = { allProductsController, createNewProduct, deleteProduct };
