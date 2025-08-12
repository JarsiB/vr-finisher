import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../components/CartContext"; // Ensure path is correct

export default function Navbar() {
  // const { cart } = useCart();
  const { cartItems } = useCart();


const totalCount = Array.isArray(cartItems)
  ? cartItems.reduce((acc, item) => acc + item.quantity, 0)
  : 0;


  return (
    <nav className="navbar navbar-expand-lg navbar-light mt-5 shadow fixed-top bg-white">
      <div className="container">
        <Link className="navbar-brand" to="/">
          <img
            src="https://vrfinishers.com/images/logo.jpg"
            alt="VR Logo"
            height="40"
            className="me-2"
          />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link to="/" className="nav-link text-secondary">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/allproduct" className="nav-link text-secondary">
                Product
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/contact" className="nav-link text-secondary">
                Contact
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/addproduct" className="nav-link text-secondary">
                Add Product
              </Link>
            </li>
            <li className="nav-item d-flex align-items-center ms-3">
              <Link to="/cart" className="nav-link position-relative">
                <ShoppingCart size={20} />
                {totalCount > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {totalCount}
                  </span>
                )}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
