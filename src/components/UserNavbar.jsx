import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/Header.css";

const Header = () => {
  const navigate = useNavigate();
  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleCart = () => setIsCartOpen((prev) => !prev);
  const closeCart = () => setIsCartOpen(false);

  return (
    <>
      <header className="hh-header">
        <div className="hh-inner">
          {/* Left: Logo */}
          <a href="/" className="hh-logo">
            SpotSaver
          </a>

          {/* Center: Main menu */}
          <nav className="hh-menu">
            <a href="/home/" className="hh-menu-item">
              Home
            </a>
            <a href="/home/ContactUs" className="hh-menu-item">
              Contact Us
            </a>
            <a href="/home/AboutUs" className="hh-menu-item">
              About Us
            </a>
            <a href="/home/Services" className="hh-menu-item">
              Services
            </a>
          </nav>

          {/* Right: Login, profile dropdown & cart */}
          <div className="hh-right">
            {/* Log In button (plain) */}
            <button 
            onClick={() => navigate("/")}
            className="hh-btn hh-btn-login">Log In</button>

            {/* Profile */}
            <div className="hh-profile">
              <button
                onClick={() => navigate("/home/UserProfile")}
                className="hh-profile-trigger flex items-center gap-2 cursor-pointer"
              >
                <span className="hh-avatar">S</span>
                <span className="hh-profile-label">Profile</span>
              </button>
            </div>

            {/* Cart button that opens sidebar */}
            <button type="button" className="hh-cart" onClick={toggleCart}>
              <span className="hh-cart-icon">🛒</span>
              <span className="hh-cart-label">Cart</span>
            </button>
          </div>
        </div>
      </header>

      {/* Cart Sidebar + Backdrop */}
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <div className="cart-backdrop" onClick={closeCart} />

          {/* Sidebar */}
          <aside className="cart-sidebar">
            <div className="cart-sidebar-header">
              <h2>Your Cart</h2>
              <button className="cart-close-btn" onClick={closeCart}>
                ✕
              </button>
            </div>

            <div className="cart-sidebar-body">
              {/* Replace this with real cart items */}
              <p className="cart-empty-text">
                Your cart is empty. Add a parking reservation to see it here.
              </p>
            </div>

            <div className="cart-sidebar-footer">
              <button
                className="cart-checkout-btn"
                onClick={() => {
                  closeCart();
                  navigate("/cart");
                }}
              >
                Go to Checkout
              </button>
            </div>
          </aside>
        </>
      )}
    </>
  );
};

export default Header;