import React from "react";

function ProductCard({ product, onAdd }) {
  console.log("Rendering:", product.id);

  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "5px" }}>
      <img
        src={product.image}
        alt={product.name}
        width="100"
        loading="lazy"
      />
      <h4>{product.name}</h4>
      <p>₹ {product.price}</p>
      <button onClick={() => onAdd(product)}>Add</button>
    </div>
  );
}

export default React.memo(ProductCard);