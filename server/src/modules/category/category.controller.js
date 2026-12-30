const z = require("zod");
const categoryModel = require("./category.model");
const productModel = require("../products/product.model");

const categoryValidatorSchema = z.object({
  name: z
    .string({ message: "Category name must be string" })
    .trim()
    .min(5, { message: "Category at least 5 char long" }),
});

const allCategory = async (req, res) => {
  let allCate = await categoryModel.find().populate("products");

  res.status(200).send({
    success: true,
    message: "All Category Fetched",
    data: allCate,
  });
};

const createCategory = async (req, res) => {
  try {
    let { data, error } = categoryValidatorSchema.safeParse(req.body);

    // console.log(error);

    if (error) {
      return res.status(400).send({
        success: false,
        message: JSON.parse(error.message)[0].message,
      });
    }

    let newCategory = categoryModel({
      name: data.name,
    });

    await newCategory.save();

    return res.status(201).send({
      success: true,
      message: "Created New Category",
      data: newCategory,
    });
  } catch (error) {
    throw new Error("Something Went Wrong" + error.message);
  }
};

const updateCategory = async (req, res) => {
  let { id } = req.params;
  let { data, error } = categoryValidatorSchema.safeParse(req.body);

  if (error) {
    return res.status(400).send({
      success: false,
      message: JSON.parse(error.message)[0].message,
    });
  }

  let targetedData = await categoryModel.findByIdAndUpdate(id, data, {
    new: true,
  });

  res.status(200).send({
    success: true,
    message: "Updated Category Success",
    data: targetedData,
  });
};

const deleteCategory = async (req, res) => {
  let { id } = req.params;

  let targetData = await categoryModel.findByIdAndDelete(id);

  targetData.products.map(async (p) => {
    await productModel.findByIdAndUpdate(p._id, { category: null });
  });

  res.status(200).send({
    success: true,
    message: "Category is deleted",
    data: targetData,
  });
};
module.exports = {
  allCategory,
  createCategory,
  updateCategory,
  deleteCategory,
};
