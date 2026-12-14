const { default: mongoose } = require("mongoose");

const emailVerifySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Auth",
    },
    token: {
      type: Number,
      required: true,
    },
    expiry: {
      type: Date,
      default: Date.now,
      expires: 120,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("EmailVerify", emailVerifySchema);
