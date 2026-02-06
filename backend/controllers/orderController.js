
const jwt = require("jsonwebtoken");
const orderService = require("../services/orderService");

async function createOrder(req, res) {
    console.log("BODY:", req.body);
    console.log("PRODUCTS:", req.body.products);
    console.log("AUTH HEADER:", req.headers['authorization']);


  try {
    // const authHeader = req.body.userId//.headers['authorization'];
    // if (!authHeader || !authHeader.startsWith("Bearer ")) {
    //   return res.status(401).json({ message: "Unauthorized" });
    // }

    //const token = authHeader.split(" ")[1];

    // let decoded;
    // try {
    //   decoded = jwt.verify(token, process.env.JWT_SECRET); 
    // } catch (err) {
    //   return res.status(401).json({ message: "Invalid token" });
    // }

    const userId = req.body.userId;//decoded._id; 
    const products = req.body.products;

    const order = await orderService.createOrder(userId, products);
    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

module.exports = {
  createOrder,
};


async function getAllOrders(req, res) {
  try {
    const orders = await orderService.getAllOrders();
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function getOrderById(req, res) {
  try {
    const orderId = req.params.id;
    const order = await orderService.getOrderById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
};
