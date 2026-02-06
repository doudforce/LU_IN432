const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    totalPrice: {
      type: Number,
      required: true,
      min: 0,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    products: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        quantity: { type: Number, min: 1, required: true },
      },
    ],
  },
  {
    timestamps: true, // <-- correct placement
  }
);

module.exports = mongoose.model("Order", orderSchema);
