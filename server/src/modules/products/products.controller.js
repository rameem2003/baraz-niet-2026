// const products = require("../../../data/products");

const categoryModel = require("../category/category.model");
const productModel = require("./product.model");
const { productValidatorSchema } = require("./product.validator");

// module.exports = products;

const allProductsController = async (req, res) => {
  let allProducts = await productModel.find().populate("category");

  res.status(200).send({
    success: true,
    message: "All Products Fetched",
    data: allProducts,
  });
};

const createNewProduct = async (req, res) => {
  // let data = req.body;

  let { data, error } = productValidatorSchema.safeParse(req.body);

  if (error) {
    return res.status(400).send({
      success: false,
      message: JSON.parse(error.message)[0].message,
    });
  }

  if (!req.file.filename) {
    return res.status(400).send({
      success: false,
      message: "Must upload an image file",
    });
  }

  let newProduct = productModel({
    name: data.name,
    category: data.category,
    price: data.price,
    stock: data.stock,
    image: `http://localhost:5000/product/${req.file.filename}`,
  });

  // update the category to load new product
  await categoryModel.findByIdAndUpdate(newProduct.category, {
    $push: {
      products: newProduct.id,
    },
  });

  await newProduct.save();

  res.status(201).send({
    success: true,
    message: "Created New Product",
    data: newProduct,
  });
};

const updateProduct = async (req, res) => {
  let { id } = req.params;
  let { data, error } = productValidatorSchema.safeParse(req.body);

  if (error) {
    return res.status(400).send({
      success: false,
      message: JSON.parse(error.message)[0].message,
    });
  }

  let targetProduct = await productModel.findByIdAndUpdate(id, data, {
    new: true,
  });

  res.status(200).send({
    success: true,
    message: "Updated Product Success",
    data: targetProduct,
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

module.exports = {
  allProductsController,
  createNewProduct,
  updateProduct,
  deleteProduct,
};
