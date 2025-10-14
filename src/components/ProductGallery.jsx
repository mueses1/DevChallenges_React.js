import React from "react";
import { useProducts } from "../hooks/useProducts";

export default function ProductGallery() {
  const { products } = useProducts();
  const product = products && products.length > 0 ? products[0] : null;

  if (!product) {
    return <div className="rounded-2xl w-full h-64 bg-gray-100" />;
  }

  const images = product.images || [];

  return (
    <section className="gallery-desktop">
      {images[0] ? (
        <img src={images[0]} alt="main product" className="main-img-desktop" />
      ) : (
        <div className="rounded-2xl w-full h-64 bg-gray-100 mb-4" />
      )}
    </section>
  );
}
