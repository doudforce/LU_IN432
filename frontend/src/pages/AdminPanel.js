import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminPanel() {
    const navigate = useNavigate();
  const [view, setView] = useState("products"); 
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(0);
  const [inStock, setInStock] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (view === "orders") {
      await axios
        .get("http://localhost:3000/orders", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => setOrders(res.data))
        .catch((err) => setMessage(err.response?.data?.message || err.message));
    }
  }, [view, token]);

   function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const productData = { name, price: Number(price), description, quantity: Number(quantity), inStock };
      await axios.post("http://localhost:3000/products", productData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Product added!");
      setName(""); setPrice(""); setDescription(""); setQuantity(0); setInStock(true);
    } catch (err) {
      console.error(err);
      setMessage("Error: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="App">
      <header className="App-header">
      <button onClick={() => setView(view === "products" ? "orders" : "products")}>
        Switch to {view === "products" ? "Orders" : "Add Product"}
      </button>

      <button onClick={() => handleLogout()}>
logout 
     </button>

      {view === "products" ? (
        <form onSubmit={handleAddProduct} style={{ marginTop: "20px", maxWidth: "400px" }}>
          {message && <p style={{ color: "red" }}>{message}</p>}

          <div>
            <label>Name:</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </div>

          <div>
            <label>Price:</label>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
          </div>

          <div>
            <label>Description:</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>

          <div>
            <label>Quantity:</label>
            <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
          </div>

          <div>
            <label>
              <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} />
              In Stock
            </label>
          </div>

          <button type="submit">Add Product</button>
        </form>
      ) : (
        <div style={{ marginTop: "20px" }}>
          <h3>Orders</h3>
          {orders.length === 0 ? (
            <p>No orders found.</p>
          ) : (
            <table border="1" cellPadding="10">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Total Price</th>
                  <th>Products</th>
                  <th>Created At</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>{order.user.email || order.user}</td>
                    <td>{order.totalPrice}</td>
                    <td>
                      {order.products.map((p) => (
                        <div key={p.product._id}>
                          {p.product.name} x {p.quantity}
                        </div>
                      ))}
                    </td>
                    <td>{new Date(order.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
     </header>
    </div>
  );
}
