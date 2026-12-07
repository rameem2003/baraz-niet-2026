const z = require("zod");
const productValidatorSchema = z.object({
  name: z
    .string({ message: "Product name must be string" })
    .trim()
    .min(5, { message: "Product at least 5 char long" }),
  category: z
    .string({ message: "Category name must be string" })
    .trim()
    .min(5, { message: "Category at least 5 char long" }),
  price: z.coerce.number({ message: "Price must be provided" }).positive({
    message: "Price must be positive number",
  }),
  stock: z.coerce
    .number({ message: "Stock must be provided" })
    .positive({
      message: "Stock must be positive number",
    })
    .default(500),
});

module.exports = { productValidatorSchema };
