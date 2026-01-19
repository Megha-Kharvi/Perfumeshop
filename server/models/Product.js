const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  name: String,
  comment: String
});

const productSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  images: [String],
  sizes: [String],
  reviews: [reviewSchema]
});

module.exports = mongoose.model("Product", productSchema);