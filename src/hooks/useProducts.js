import { useState, useEffect } from "react";

export function useProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then(setProducts)
      .catch(console.error);
  }, []);

  return { products };
}
