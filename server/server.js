const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

/* ---------------- MIDDLEWARE ---------------- */
app.use(cors());
app.use(express.json());

/* ---------------- STATIC IMAGES ---------------- */
/* this makes /perfumes/rose.jpg work */
app.use("/perfumes", express.static(path.join(__dirname, "../client/public/perfumes")));

/* ---------------- ROUTES ---------------- */
app.use("/api/products", require("./routes/productRoutes"));

/* ---------------- MONGODB ---------------- */
mongoose
  .connect("mongodb://127.0.0.1:27017/perfumeDB")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log(err));

/* ---------------- SERVER ---------------- */
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});