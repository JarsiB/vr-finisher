// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./Home";
import Productpage from "./components/Productpage";
import "./App.css";
import CategoryPage from "./components/CategoryPage";
import ProductDetailPage from "./components/ProductDetailPage";
// import Admin from "./components/Admin";
import Addproduct from "./components/Addproduct";
import Addtocart from "./components/Addtocart";
import Checkout from "./components/Checkout ";
import Payment from "./components/Payment";
import Allproduct from "./components/Allproduct";
import Nav2 from "./components/Nav2";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Contact from "./components/Contact";
import LoginPage from "./components/LoginPage";

export default function App() {
  return (
    <Router>
      <Nav2></Nav2>
      {/* <Navbar /> */}
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <div className="container-fluid ">
              <Home />
            </div>
          }
        />
        <Route
          path="/about"
          element={<div className="container ">About Page</div>}
        />
        <Route
          path="/product"
          element={
            <div className="container mt-4">{/* <Productpage /> */}</div>
          }
        />
        <Route
          path="/allproduct"
          element={
            <div className=" mt-4">
              <Allproduct />
            </div>
          }
        />
        {/* <Route
          path="/contact"
          element={<div className="container mt-4">Contact Page</div>}
        /> */}
        <Route
          path="/cart"
          element={
            <div className="mt-4">
              <Addtocart />
            </div>
          }
        />
        <Route
          path="/addproduct"
          element={
            <div className="container mt-4">
              <Addproduct />
            </div>
          }
        />
        {/* <Route path="/products" element={<Productpage />} /> */}
        <Route path="/category/:categoryName" element={<CategoryPage />} />
        <Route path="/product/:productId" element={<ProductDetailPage />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}
