const mongoose = require('mongoose');
const Product = require('../models/Product');

// CREATE
async function createProduct(req, res) {
  const { name, price, stock } = req.body || {};
  const product = await Product.create({ name, price, stock });
  res.status(201).json(product);
}

// READ all
async function getProducts(req, res) {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
}

// READ one
async function getProduct(req, res) {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
}

// UPDATE (only the fields you send are changed)
async function updateProduct(req, res) {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });

  const { name, price, stock } = req.body || {};
  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;
  if (stock !== undefined) product.stock = stock;

  await product.save(); // runs the schema validation
  res.json(product);
}

// DELETE
async function deleteProduct(req, res) {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json({ message: 'Product deleted' });
}

// Reject ids that MongoDB cannot understand
function checkId(req, res, next, id) {
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: 'Invalid product id' });
  }
  next();
}

module.exports = {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
  checkId,
};
