import React from "react";
import Heart from "../assets/icons/Heart.svg";

export default function Header({ setPage, cartCount, wishlistCount }) {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
      <h1
        className="text-xl font-bold tracking-tight cursor-pointer"
        onClick={() => setPage("product")}
      >
        Simple Product Page
      </h1>

      <div className="flex items-center gap-4">
        <button
          onClick={() => setPage("wishlist")}
          className="relative flex items-center"
        >
          <img src={Heart} alt="wishlist" className="w-5 h-5" />
          {wishlistCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
              {wishlistCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setPage("cart")}
          className="relative flex items-center"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.8"
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 3h1.386a.75.75 0 0 1 .736.605l.528 2.64m0 0L6.75 14.25A1.5 1.5 0 0 0 8.232 15.75h9.518a1.5 1.5 0 0 0 1.482-1.26l1.134-6.39H5.25m.65 3h13.088m-8.963 9a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm7.5 0a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z"
            />
          </svg>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs rounded-full px-1">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
