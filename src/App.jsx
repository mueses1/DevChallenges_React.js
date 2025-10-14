import React, { useState } from "react";
import Header from "./components/Header.jsx";
import ProductInfo from "./components/ProductInfo.jsx";
import ProductGallery from "./components/ProductGallery.jsx";
import "./index.css";

function CartPage({ cartItems }) {
  return (
    <div className="personal-page">
      <h2>🛒 My Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul>
          {cartItems.map((item, i) => (
            <li key={i}>
              {item.title} - ${item.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function WishlistPage({ wishlist }) {
  return (
    <div className="personal-page">
      <h2>❤️ My Wishlist</h2>
      {wishlist.length === 0 ? (
        <p>Your wishlist is empty.</p>
      ) : (
        <ul>
          {wishlist.map((item, i) => (
            <li key={i}>
              {item.title} - ${item.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("product");
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const product = {
    title: "Nike Air Zoom Pegasus 38 for Running Men",
    price: 59.0,
    color: "Black",
    size: "42",
  };

  const handleAddToCart = () => {
    setCartItems((prev) => [...prev, product]);
  };

  const handleAddToWishlist = () => {
    setWishlist((prev) => [...prev, product]);
  };

  return (
    <div className="min-h-screen bg-[#f6f6f6]">
      <Header 
        setPage={setPage}
        cartCount={cartItems.length}
        wishlistCount={wishlist.length}
      />

      <main className="product-layout">
        {page === "product" && (
          <>
            <ProductGallery />
            <ProductInfo
              onAddToCart={handleAddToCart}
              onAddToWishlist={handleAddToWishlist}
              setPage={setPage}
              cartCount={cartItems.length}
              wishlistCount={wishlist.length}
            />
          </>
        )}
        {page === "cart" && <CartPage cartItems={cartItems} />}
        {page === "wishlist" && <WishlistPage wishlist={wishlist} />}
      </main>
    </div>
  );
}