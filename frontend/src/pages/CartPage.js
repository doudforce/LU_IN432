import { useState, useEffect } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";


export default function CartPage() {
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);

    
}, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const removeItem = (productId) => {
    setCart(cart.filter((item) => item._id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item._id === productId
          ? {
              ...item,
              cartQuantity:
                quantity > item.quantity
                  ? item.quantity
                  : quantity < 1
                  ? 1
                  : quantity,
            }
          : item
      )
    );
  };

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.cartQuantity,
    0
  );

  
  const placeOrder = async () => {
    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const decoded = jwtDecode(token);
      const orderData = {
      userId: decoded._id,
      products: cart.map((item) => ({
        product: item._id,
        quantity: item.cartQuantity,
      })),
    };

      const response = await axios.post(
        "http://localhost:3000/orders",
        orderData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Order placed successfully!");
      setCart([]); //fadiya baad ma taaml order
      localStorage.removeItem("cart");
    } catch (err) {
      console.error(err);
      setMessage("Could not place order: " + err.message);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
      <h2>Your Cart</h2>

      {message && <p style={{ color: "red" }}>{message}</p>}

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", padding: "10px" }}>Product</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item._id} style={{ borderBottom: "1px solid #ccc" }}>
                <td style={{ padding: "10px" }}>{item.name}</td>
                <td style={{ textAlign: "center" }}>${item.price}</td>
                <td style={{ textAlign: "center" }}>
                  <input
                    type="number"
                    value={item.cartQuantity}
                    min="1"
                    max={item.quantity}
                    onChange={(e) =>
                      updateQuantity(item._id, parseInt(e.target.value))
                    }
                    style={{ width: "60px", textAlign: "center" }}
                  />
                </td>
                <td style={{ textAlign: "center" }}>
                  ${(item.price * item.cartQuantity).toFixed(2)}
                </td>
                <td style={{ textAlign: "center" }}>
                  <button onClick={() => removeItem(item._id)}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {cart.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h3>Total: ${totalPrice.toFixed(2)}</h3>
          <button
            onClick={placeOrder}
            style={{
              padding: "10px 20px",
              backgroundColor: "#1a73e8",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Place Order
          </button>
        </div>
      )}
    </header>
    </div>
  );
}
