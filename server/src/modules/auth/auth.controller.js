const authModel = require("./auth.model");
const { authValidatorSchema, loginValidator } = require("./auth.validator");
const bcrypt = require("bcryptjs");
const email_tokenModel = require("./email_token.model");
const { sendVerificationEmail } = require("../../lib/email");
const jwt = require("jsonwebtoken");

const randomToken = () => {
  return Math.floor(1000 + Math.random() * 9000);
};

const userLogin = async (req, res) => {
  const { data, error } = loginValidator.safeParse(req.body);

  if (error) {
    return res.status(400).send({
      success: false,
      message: JSON.parse(error.message)[0].message,
    });
  }

  // exist email
  let user = await authModel.findOne({ email: data.email });

  if (!user) {
    return res.status(400).send({
      success: false,
      message: "Invalid Email or Password",
    });
  }

  // password check
  let match = await bcrypt.compare(data.password, user.password); // false

  if (!match) {
    return res.status(400).send({
      success: false,
      message: "Invalid Email or Password",
    });
  }

  // res.status(200).send({ match });

  let accessToken = jwt.sign(
    { _id: user._id, name: user.name, email: user.email, role: user.role },
    process.env.JWT_TOKEN_SECRET,
    { expiresIn: "15m" },
  );
  let refreshToken = jwt.sign(
    { _id: user._id, name: user.name, email: user.email, role: user.role },
    process.env.JWT_TOKEN_SECRET,
    { expiresIn: "7d" },
  );

  res.cookie("access_token", accessToken, {
    maxAge: 15 * 60 * 1000, // 15m milliseconds
    httpOnly: true, // Prevents client-side JS from reading the cookie
    secure: process.env.NODE_ENV === "production", // Sends only over HTTPS in production
    sameSite: "lax", // Protects against CSRF attacks
  });
  res.cookie("refresh_token", refreshToken, {
    maxAge: 24 * 60 * 60 * 1000 * 7, // 1 day in milliseconds
    httpOnly: true, // Prevents client-side JS from reading the cookie
    secure: process.env.NODE_ENV === "production", // Sends only over HTTPS in production
    sameSite: "lax", // Protects against CSRF attacks
  });

  res.status(200).send({
    success: true,
    message: "Login Success",
  });
};

const adminLogin = async (req, res) => {
  const { data, error } = loginValidator.safeParse(req.body);

  if (error) {
    return res.status(400).send({
      success: false,
      message: JSON.parse(error.message)[0].message,
    });
  }

  // exist email
  let user = await authModel.findOne({ email: data.email });

  if (!user) {
    return res.status(400).send({
      success: false,
      message: "Invalid Email or Password",
    });
  }

  if (user.role != "ADMIN") {
    return res.status(401).send({
      success: false,
      message: "Unathorized access",
    });
  }

  // password check
  let match = await bcrypt.compare(data.password, user.password); // false

  if (!match) {
    return res.status(400).send({
      success: false,
      message: "Invalid Email or Password",
    });
  }

  // res.status(200).send({ match });

  let accessToken = jwt.sign(
    { _id: user._id, name: user.name, email: user.email, role: user.role },
    process.env.JWT_TOKEN_SECRET,
    { expiresIn: "15m" },
  );
  let refreshToken = jwt.sign(
    { _id: user._id, name: user.name, email: user.email, role: user.role },
    process.env.JWT_TOKEN_SECRET,
    { expiresIn: "7d" },
  );

  res.cookie("access_token", accessToken, {
    maxAge: 15 * 60 * 1000, // 15m milliseconds
    httpOnly: true, // Prevents client-side JS from reading the cookie
    secure: process.env.NODE_ENV === "production", // Sends only over HTTPS in production
    sameSite: "lax", // Protects against CSRF attacks
  });
  res.cookie("refresh_token", refreshToken, {
    maxAge: 24 * 60 * 60 * 1000 * 7, // 1 day in milliseconds
    httpOnly: true, // Prevents client-side JS from reading the cookie
    secure: process.env.NODE_ENV === "production", // Sends only over HTTPS in production
    sameSite: "lax", // Protects against CSRF attacks
  });

  res.status(200).send({
    success: true,
    message: "Admin Login Success",
  });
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

  let link = `http://localhost:5000/auth/user/verify-email/${token}`;

  await newToken.save();
  // user email verification mail sent
  await sendVerificationEmail(data.email, "Verify Email", link);

  res.status(201).send({
    success: true,
    message: "Account Created",
  });
};

const adminRegistration = async (req, res) => {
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
    role: "ADMIN",
    isVerified: true,
    password: hashedPassword,
  });

  await newUser.save();

  // // create new token
  // let token = randomToken();

  // let newToken = email_tokenModel({
  //   userId: newUser._id,
  //   token,
  // });

  // let link = `http://localhost:5000/auth/user/verify-email/${token}`;

  // await newToken.save();
  // // user email verification mail sent
  // await sendVerificationEmail(data.email, "Verify Email", link);

  res.status(201).send({
    success: true,
    message: "Admin Account Created",
  });
};

const emailVerification = async (req, res) => {
  let { token } = req.params;

  // token is valid or not
  if (!token) {
    res.status(400).send({
      success: false,
      message: "Invalid Token",
    });
  }

  // token is exist or not
  let existToken = await email_tokenModel.findOne({ token });

  if (!existToken) {
    res.status(400).send({
      success: false,
      message: "Invalid Token",
    });
  }

  // verify the user email
  await authModel.findByIdAndUpdate(existToken.userId, { isVerified: true });

  res.status(200).send({
    success: true,
    message: "User email verified",
  });
};

module.exports = {
  userRegistration,
  emailVerification,
  userLogin,
  adminLogin,
  adminRegistration,
};
