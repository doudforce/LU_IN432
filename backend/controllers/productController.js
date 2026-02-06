const productService = require("../services/productService");

getAllProducts = async (req, res) => {
  try {
    console.log("Fetching all products from controller");
    const products = await productService.findAllProducts();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

createProduct = async (req, res) => {
  try {
    console.log("create product body from controller:", req.body);
    const productData = req.body;
    const newProduct = await productService.createProduct(productData);
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: error.stack });
  }
};

deleteProductByName = async (req, res) => {
  try {
    console.log("Deleting product by name from controller");
    const productName = req.params.name;
    const isDeleted = await productService.deleteProductByName(productName);
    isDeleted.deletedCount === 0
      ? res.status(404).json({ message: "Product not found" })
      : res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

getProductByName = async (req, res) => {
  try {
    console.log("Fetching product by name from controller");
    const productName = req.params.name;
    const product = await productService.getProductByName(productName);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};  

module.exports = {
    getAllProducts,
    createProduct,
    deleteProductByName,
    getProductByName
}