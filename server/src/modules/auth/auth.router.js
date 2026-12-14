const express = require("express");
const { userRegistration } = require("./auth.controller");

const router = express.Router();

router.post("/user/registration", userRegistration);

module.exports = router;
