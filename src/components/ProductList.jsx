import React, { useState, useMemo, useCallback, useEffect } from "react";
import { FixedSizeList as List } from "react-window";
import ProductCard from "./ProductCard";

const generateProducts = () => {
  return Array.from({ length: 1000 }, (_, i) => ({
    id: i,
    name: `Product ${i}`,
    price: Math.floor(Math.random() * 1000),
    image: "https://via.placeholder.com/150.webp"
  }));
};

export default function ProductList() {
  const [products] = useState(generateProducts());
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

  // Debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Memoized filter
  const filteredProducts = useMemo(() => {
    return products.filter(p =>
      p.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [products, query]);

  const handleAdd = useCallback((product) => {
    alert(`Added ${product.name}`);
  }, []);

  const Row = ({ index, style }) => (
    <div style={style}>
      <ProductCard
        product={filteredProducts[index]}
        onAdd={handleAdd}
      />
    </div>
  );

  return (
    <div>
      <h2>Products (1000+)</h2>

      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <List
        height={500}
        itemCount={filteredProducts.length}
        itemSize={200}
        width={"100%"}
      >
        {Row}
      </List>
    </div>
  );
}