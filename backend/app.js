const express = require("express");
const db = require("./config/db");
const dotenv = require("dotenv");
const cors = require('cors');
dotenv.config();

const app = express();

app.use(cors({
    origin:"http://localhost:3001",
    methods:["POST","GET","DELETE","PUT"],
    exposedHeaders: ["Authorization"]
}));

app.use(express.json());

app.use("/products", require("./routers/productRoute"));
app.use("/users", require("./routers/userRoute"));
app.use("/orders", require("./routers/orderRoute"));

db();

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});