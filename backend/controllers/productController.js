const Product = require("../models/Product");
const fs = require("fs");
const path = require("path");

// CREATE
exports.addProduct = async (req, res) => {
  try {
    const { name, price, quantity } = req.body;
    if (!name || price == null || quantity == null)
      return res.status(400).json({ message: "All fields are required" });
    if (price <= 0 || quantity <= 0)
      return res.status(400).json({ message: "Price or quantity cannot be negative or null" });

    const image = req.file ? `/uploads/${req.file.filename}` : "";
    const product = new Product({ name, price, quantity, image });
    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// READ
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// UPDATE
exports.updateProduct = async (req, res) => {
  try {
    const { name, price, quantity } = req.body;
    if (!name || price == null || quantity == null)
      return res.status(400).json({ message: "All fields are required" });
    if (price <= 0 || quantity <= 0)
      return res.status(400).json({ message: "Price or quantity cannot be negative or null" });

    const updatedData = { name, price, quantity };
    if (req.file) updatedData.image = `/uploads/${req.file.filename}`;

    const updatedProduct = await Product.findByIdAndUpdate(req.params.id, updatedData, { new: true });
    if (!updatedProduct) return res.status(404).json({ message: "Product not found" });

    res.json(updatedProduct);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// DELETE
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Delete the image file if it exists
    if (product.image) {
      const imagePath = path.join(__dirname, "..", product.image);
      fs.unlink(imagePath, (err) => {
        if (err) console.error("Failed to delete image:", err);
      });
    }

    // Delete the product document
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product and its image deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
