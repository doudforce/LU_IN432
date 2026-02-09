export default function ProductCard({ key , product, onAddToCart }) {
  return (
    <div
      style={{
        width: "280px",
        borderRadius: "16px",
        backgroundColor: "#fff",
        boxShadow: "0 6px 20px rgba(0,0,0,0.12)",
        overflow: "hidden",
        transition: "all 0.3s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
        e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.18)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.12)";
      }}
    >
      

      <div style={{ padding: "15px" }}>
        <h3 style={{ margin: "0 0 10px 0", color: "#222", fontSize: "18px" }}>
          {product.name}
        </h3>

        <p style={{ fontSize: "14px", color: "#555", height: "45px", overflow: "hidden" }}>
          {product.description || "No description available"}
        </p>

        <p
          style={{
            fontWeight: "bold",
            color: "#1a73e8",
            fontSize: "16px",
            margin: "8px 0",
          }}
        >
          ${product.price.toFixed(2)}
        </p>

        <span
          style={{
            display: "inline-block",
            padding: "3px 8px",
            borderRadius: "12px",
            fontSize: "12px",
            color: "#fff",
            backgroundColor: product.inStock ? "green" : "red",
            marginBottom: "10px",
          }}
        >
          {product.inStock ? "In Stock" : "Out of Stock"}
        </span>

        <button
          onClick={() => onAddToCart(product)}
          disabled={!product.inStock}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "12px",
            border: "none",
            backgroundColor: product.inStock ? "#00ff6eff" : "#ff6f61",
            color: "#fff",
            fontWeight: "bold",
            fontSize: "14px",
            cursor: product.inStock ? "pointer" : "not-allowed",
            transition: "background 0.3s",
          }}
         
        >
          {product.inStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
}
