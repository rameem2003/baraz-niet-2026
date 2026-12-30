require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");

const productRouter = require("./modules/products/router");
const categoryRouter = require("./modules/category/category.router");
const authRouter = require("./modules/auth/auth.router");
const connectDb = require("../config/db");

const app = express();
connectDb();

app.use(cookieParser());
app.use(express.json());
app.use(
  "/product",
  express.static(path.join(__dirname, "../", "upload/products")),
);
// api routes connected
app.use("/products", productRouter);
app.use("/category", categoryRouter);
app.use("/auth", authRouter);

app.get("/", (req, res) => {
  res.status(200).send({ success: true, status: "ok" });
});

app.use((req, res) => {
  res.status(404).send({
    success: false,
    message: "Route Not Found",
  });
});

app.use((err, req, res, next) => {
  // console.log(err);

  res.status(500).send({
    success: false,
    message: "Internal Server Error" + err,
  });
});

module.exports = app;
