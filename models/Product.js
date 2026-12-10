const mongoose = require('mongoose');

// The schema describes what one product looks like
const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    price: { type: Number, required: [true, 'Price is required'], min: 0 },
    stock: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true } // adds createdAt and updatedAt
);

module.exports = mongoose.model('Product', productSchema);
