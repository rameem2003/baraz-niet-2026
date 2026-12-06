const mongoose = require("mongoose");

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("DB Connectted");
  } catch (error) {
    console.log(error);
    console.log("DB Connection Failed");
  }
};

module.exports = connectDb;
