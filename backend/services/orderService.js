const Order = require("../models/order");
const Product = require("../models/product");

async function createOrder(userId, products) {
  try {
    if (!products || products.length === 0) {
      throw new Error("No products provided for the order");
    }

    let totalPrice = 0;
    for (const item of products) {
      const product = await Product.findById(item.product);
      if (!product) throw new Error(`Product ${item.product} not found`);
      if (product.quantity < item.quantity) {
        throw new Error(`Not enough stock for product ${product.name}`);
      }

      totalPrice += product.price * item.quantity;

      // na2es menel stok
      product.quantity -= item.quantity;
      await product.save();
    }

    const order = new Order({
      user: userId,
      products: products,
      totalPrice: totalPrice,
    });

    return await order.save();
  } catch (error) {
    throw error;
  }
}

async function getAllOrders() {
  return Order.find().populate("user").populate("products.product");
}

async function getOrderById(orderId) {
  return Order.findById(orderId).populate("user").populate("products.product");
}

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
};
