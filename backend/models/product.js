const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {type: String,required: true,trim: true},

    description: {type:String, default: ""},

    quantity: {type: Number,required:true,min:0},

    price: {type: Number,required: true,min: 0},

    inStock: {type: Boolean,default: true}
  },);

module.exports = mongoose.model("Product", productSchema);
