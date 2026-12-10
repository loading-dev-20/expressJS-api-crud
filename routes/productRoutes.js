const express = require('express');
const controller = require('../controllers/productController');

const router = express.Router();

// Runs for every route that has :id
router.param('id', controller.checkId);

router.post('/', controller.createProduct);
router.get('/', controller.getProducts);
router.get('/:id', controller.getProduct);
router.put('/:id', controller.updateProduct);
router.delete('/:id', controller.deleteProduct);

module.exports = router;
