import { useState } from "react";
import axios from "axios";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [product, setProduct] = useState(null); 
  const [message, setMessage] = useState("");

  
  const handleAddToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find((item) => item._id === product._id);

    if (existing) {
      if (existing.cartQuantity < product.quantity) {
        existing.cartQuantity += 1;
      } else {
        alert("Cannot add more than stock quantity!");
        return;
      }
    } else {
      cart.push({ ...product, cartQuantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
  };


  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.get(
        `http://localhost:3000/products/${query}`
      );

      if (!response.data) {
        setMessage("Product not found.");
        setProduct(null);
      } else {
        setProduct(response.data); 
        setMessage("");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error fetching product: " + err.message);
      setProduct(null);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Search Product</h2>

      <form onSubmit={handleSearch} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search by product name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 15px",
            marginLeft: "10px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#1a73e8",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </form>

      {message && <p>{message}</p>}


      {product && (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", padding: "10px" }}>Name</th>
              <th>Description</th>
              <th>Price</th>
              <th>Stock</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid #ccc" }}>
              <td style={{ padding: "10px" }}>{product.name}</td>
              <td>{product.description}</td>
              <td>${product.price.toFixed(2)}</td>
              <td>{product.inStock ? "In Stock" : "Out of Stock"}</td>
              <td>
                <button
                  onClick={() => handleAddToCart(product)}
                  disabled={!product.inStock}
                  style={{
                    padding: "5px 10px",
                    borderRadius: "6px",
                    border: "none",
                    backgroundColor: "#ff6f61",
                    color: "#fff",
                    cursor: product.inStock ? "pointer" : "not-allowed",
                  }}
                >
                  Add to Cart
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  );
}
