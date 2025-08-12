// const express = require("express");
// const app = express();
// const mongoose = require("mongoose");
// const morgan = require("morgan");
// const cors = require("cors");

// app.use(cors());
// app.use(morgan("dev"));
// app.use(express.json());

// const infoRouter = require("./router");

// app.use("/product", infoRouter);

// app.listen(5000, () => {
//   console.log("server started on 5000");
// });

// mongoose
//   .connect("mongodb://127.0.0.1:27017/vrfinisherDB", {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(() => {
//     console.log("Connected successfully to MongoDB");
//   })
//   .catch((error) => {
//     console.error("Connection error:", error);
//   });

import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/vrfinishers", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Schema
const productSchema = new mongoose.Schema({
  category: String,
  product: String,
  stock: Number,
  price: Number,
  image: String,
});

const Product = mongoose.model("Product", productSchema);

// Add Product API
app.post("/api/products", async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.status(201).json({ message: "Product added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get All Products API
// app.get("/api/products", async (req, res) => {
//   const products = await Product.find();
//   res.json(products);
// });
// Get All Products or Filter by Category
app.get("/api/products", async (req, res) => {
  try {
    const { category } = req.query;
    let products;

    if (category) {
      products = await Product.find({ category: category });
    } else {
      products = await Product.find();
    }

    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update Product API
app.put("/api/products/:id", async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // returns the updated document
    );
    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete Product API
app.delete("/api/products/:id", async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
