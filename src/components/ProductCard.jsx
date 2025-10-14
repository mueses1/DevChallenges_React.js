import React from "react";

export default function ProductCard({ product }) {
  if (!product) return null;

  const { title, price, currency, images } = product;

  return (
    <article className="bg-white p-4 rounded-xl shadow-sm">
      {images && images[0] && (
        <img src={images[0]} alt={title} className="w-full rounded-lg mb-3" />
      )}
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-green-700 font-medium mt-2">
        {currency === "COP" ? `$${(price / 1000).toLocaleString()} COP` : `${currency} ${price}`}
      </p>
    </article>
  );
}
