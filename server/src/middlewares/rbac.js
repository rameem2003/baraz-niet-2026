const admin = (req, res, next) => {
  if (req.user.role == "ADMIN") {
    return next();
  } else {
    return res.status(401).send({
      success: false,
      message: "unathorixed access",
    });
  }
};

module.exports = { admin };
