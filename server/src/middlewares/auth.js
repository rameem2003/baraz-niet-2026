const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  req.user = null;
  console.log("Middleware triggeed");
  let accessToken = req.cookies?.access_token;
  let refreshToken = req.cookies?.refresh_token;

  // console.log("access token", accessToken);
  // console.log("refresh token", refreshToken);

  if (accessToken) {
    let decoded = jwt.verify(accessToken, process.env.JWT_TOKEN_SECRET);
    if (decoded) {
      req.user = decoded;
      return next();
    }
  }

  if (refreshToken) {
    let decoded = jwt.verify(refreshToken, process.env.JWT_TOKEN_SECRET);
    if (decoded) {
      let accessToken = jwt.sign(
        {
          _id: decoded._id,
          name: decoded.name,
          email: decoded.email,
          role: decoded.role,
        },
        process.env.JWT_TOKEN_SECRET,
        { expiresIn: "15m" },
      );
      let refreshToken = jwt.sign(
        {
          _id: decoded._id,
          name: decoded.name,
          email: decoded.email,
          role: decoded.role,
        },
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

      req.user = decoded;
      return next();
    }
  } else {
    return res.status(401).send({
      success: false,
      message: "Invalid Token | unathorixed access",
    });
  }
};

module.exports = auth;
