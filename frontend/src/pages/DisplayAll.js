import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

export default function DisplayAllProducts() {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");


  function handleAddToCart(product) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find((item) => item._id === product._id);

    if (existing) {
        if (existing.cartQuantity < product.quantity) { 
             existing.cartQuantity += 1;
        } else {
        alert("Cannot add more than stock quantity!");
        }
    } else {
        cart.push({ ...product, cartQuantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
}


  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await axios.get("http://localhost:3000/products");
        setProducts(response.data);
        console.log("Fetched products:", response.data);
      } catch (err) {
        setMessage("Could not fetch products: " + err.message);
      }
    }

    fetchProducts();
  }, []);

  
  return (
    <div className="App">
      <header className="App-header">
      <h2>All Products</h2>

      {message && <p>{message}</p>}

      {products.length === 0 && !message && <p>No products found</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {products.map((product) => (
          <ProductCard key={product._id} product={product} onAddToCart={(p)=>handleAddToCart(p)}/>
        ))}
      </div>
    </header>
    </div>
  );
}


