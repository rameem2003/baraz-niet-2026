const express = require("express");
const {
  userRegistration,
  emailVerification,
  userLogin,
  adminRegistration,
  adminLogin,
} = require("./auth.controller");

const router = express.Router();

router.post("/admin/registration", adminRegistration);
router.post("/admin/login", adminLogin);
router.post("/user/registration", userRegistration);
router.post("/user/login", userLogin);

router.get("/user/verify-email/:token", emailVerification);

module.exports = router;
