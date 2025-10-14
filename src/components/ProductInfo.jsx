import React from "react";
import Heart from "../assets/icons/Heart.svg";
import Cart from "../assets/icons/cart.svg";
import "./ProductInfo.css";
import { useProducts } from "../hooks/useProducts";

export default function ProductInfo({ 
  onAddToCart, 
  onAddToWishlist,
  setPage,
  cartCount,
  wishlistCount 
}) {
  const { products } = useProducts();
  const product = products && products.length > 0 ? products[0] : null;

  if (!product) {
    return (
      <section className="product-info-section">
        <div className="product-info">
          <div className="h-8 w-1/2 bg-gray-200 rounded" />
          <div className="h-6 w-1/3 bg-gray-100 rounded" />
          <div className="h-36 bg-gray-100 rounded" />
        </div>
      </section>
    );
  }

  return (
    <section className="product-info-section">
      <div className="product-info">
        {/* Breadcrumb con botones a la derecha */}
        <div className="breadcrumb-row">
          <div className="product-breadcrumbs">
            Home &gt; Products &gt; Sneakers
          </div>
          <div className="header-buttons">
            <button
              onClick={() => setPage("wishlist")}
              className="header-icon-btn"
            >
              <img src={Heart} alt="wishlist" className="header-icon" />
              {wishlistCount > 0 && (
                <span className="header-badge">{wishlistCount}</span>
              )}
            </button>
            <button
              onClick={() => setPage("cart")}
              className="header-icon-btn"
            >
              <img src={Cart} alt="cart" className="header-icon" />
              {cartCount > 0 && (
                <span className="header-badge header-badge-cart">{cartCount}</span>
              )}
            </button>
          </div>
        </div>

        <h1 className="product-title">{product.title}</h1>
        
        <p className="product-description">
          The Nike Air Zoom Pegasus 38 is a high-performance running shoe designed for men.
          With its lightweight and responsive midsole, this shoe provides excellent cushioning.
          The Pegasus 38 features a full-length Zoom Air unit for a natural stride.
          The upper is made of a breathable mesh material for a snug and comfortable fit.
        </p>

        <div className="product-highlights">
          <strong>Highlights:</strong>
          <ul>
            <li>Lightweight and Responsive Midsole.</li>
            <li>Full-Length Zoom Air Unit.</li>
            <li>Breathable Mesh Upper.</li>
          </ul>
        </div>

        {/* Bloque de precio y botones */}
        <div className="product-buy-block">
          <div className="buy-details">
            <div>
              <span className="buy-label">COLOR</span>
              <span className="buy-value">Black</span>
            </div>
            <div>
              <span className="buy-label">SIZE</span>
              <span className="buy-value">42</span>
            </div>
            <div className="buy-price">$59.00</div>
          </div>
          <div className="product-buttons">
            <button className="btn-cart" onClick={onAddToCart}>
              Add to cart
            </button>
            <button className="btn-wishlist" onClick={onAddToWishlist}>
              <img src={Heart} alt="wishlist" className="wishlist-icon" />
              Add to wishlist
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}