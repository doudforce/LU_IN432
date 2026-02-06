const productController = require("../controllers/productController");
const express = require("express");
const router = express.Router();

const isAdminMiddleware = require("../middlewares/adminMiddleware");
const authMiddleware = require("../middlewares/authMiddleware");

router.get("/", productController.getAllProducts);

router.get("/:name", productController.getProductByName);

router.use(authMiddleware);

router.delete("/:name", isAdminMiddleware, productController.deleteProductByName);

router.post("/", isAdminMiddleware, productController.createProduct);

module.exports = router;