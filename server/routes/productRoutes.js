const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

/* GET ALL PRODUCTS */
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* GET SINGLE PRODUCT */
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ADD REVIEW (WITH STAR RATING FIX) */
router.post("/:id/review", async (req, res) => {
  try {
    const { name, comment, rating } = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          reviews: {
            name,
            comment,
            rating: Number(rating)  // 👈 IMPORTANT: always store as number
          }
        }
      },
      { new: true } // returns updated document immediately
    );

    res.json(updatedProduct);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
