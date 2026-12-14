const authModel = require("./auth.model");
const { authValidatorSchema } = require("./auth.validator");
const bcrypt = require("bcryptjs");
const email_tokenModel = require("./email_token.model");
const { sendVerificationEmail } = require("../../lib/email");

const randomToken = () => {
  return Math.floor(1000 + Math.random() * 9000);
};

const userRegistration = async (req, res) => {
  const { data, error } = authValidatorSchema.safeParse(req.body);

  if (error) {
    return res.status(400).send({
      success: false,
      message: JSON.parse(error.message)[0].message,
    });
  }

  // email is exist
  let existMail = await authModel.findOne({ email: data.email });
  if (existMail) {
    res.status(401).send({
      success: false,
      message: "Invalid Email",
    });
  }
  // password must be hashed
  let hashedPassword = await bcrypt.hash(data.password, 12);
  // create a new account
  let newUser = authModel({
    name: data.name,
    email: data.email,
    password: hashedPassword,
  });

  await newUser.save();

  // create new token
  let token = randomToken();

  let newToken = email_tokenModel({
    userId: newUser._id,
    token,
  });

  let link = `http://localhost:5000/auth/email-verify/${token}`;

  await newToken.save();
  // user email verification mail sent
  await sendVerificationEmail(data.email, "Verify Email", link);

  res.status(201).send({
    success: true,
    message: "Account Created",
  });
};

module.exports = { userRegistration };
