const mongoose = require("mongoose");

const infoSchema = mongoose.Schema({
  category: { type: String, required: true },
  product: { type: String, required: true },
  stock: { type: Number, required: true },
  price: { type: Number, required: true },
});

module.exports = mongoose.model("addproduct", infoSchema);
