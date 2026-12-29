const express = require("express");
const {
  userRegistration,
  emailVerification,
  userLogin,
} = require("./auth.controller");

const router = express.Router();

router.post("/user/registration", userRegistration);
router.post("/user/login", userLogin);

router.get("/user/verify-email/:token", emailVerification);

module.exports = router;
