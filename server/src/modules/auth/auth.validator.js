const z = require("zod");

const authValidatorSchema = z.object({
  name: z
    .string({ message: "User name must be string" })
    .trim()
    .min(5, { message: "User at least 5 char long" }),

  email: z
    .string({ message: "Email must be string" })
    .trim()
    .email({ message: "Invalid email" }),

  password: z
    .string({ message: "User name must be string" })
    .min(6, { message: "Password at least 6 char long" })
    .max(8, { message: "Password at most 8 char long" }),
});

const loginValidator = z.object({
  email: z
    .string({ message: "Email must be string" })
    .trim()
    .email({ message: "Invalid email" }),

  password: z
    .string({ message: "User name must be string" })
    .min(6, { message: "Password at least 6 char long" })
    .max(8, { message: "Password at most 8 char long" }),
});

module.exports = { authValidatorSchema, loginValidator };
