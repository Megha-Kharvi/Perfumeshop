const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

/* GET ALL PRODUCTS */
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

/* GET SINGLE PRODUCT */
router.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json(product);
});

/* ADD REVIEW */
router.post("/:id/reviews", async (req, res) => {
  const { name, comment } = req.body;

  const product = await Product.findById(req.params.id);

  product.reviews.push({ name, comment });

  await product.save();

  res.json(product);
});

module.exports = router;
