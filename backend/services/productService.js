const Product = require("../models/product");


async function getProductByName(productName) {
  return await Product.findOne({ name: productName });
}

findAllProducts = async () => {
  return await Product.find();
};

deleteProductByName = async (productName) => {
  return await Product.deleteOne({ name: productName });
};

createProduct = async (productData) => {
  const product = new Product(productData);
  return await product.save();
}

module.exports = {
  getProductByName,
  findAllProducts,
  deleteProductByName,
  createProduct
};