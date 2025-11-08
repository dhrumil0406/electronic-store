const express = require('express');
const router = express.Router();
const InventoryController = require('../controllers/InventoryController');
const SalesController = require('../controllers/SalesController');

router.post('/addInventory', InventoryController.addInventoryItem);
router.get('/getAllInventory', InventoryController.getAllInventoryItems);
router.get('/getInventoryById/:id', InventoryController.getInventoryItemById);
router.put('/updateInventory/:id', InventoryController.updateInventoryItemById);
router.delete('/deleteInventory/:id', InventoryController.deleteInventoryItemById);
router.get('/getInventoryByBrand', InventoryController.getInventoryByBrand);
router.get('/getInventoryByItem', InventoryController.getInventoryByItem);

router.post('/purchaseInventory', SalesController.purchaseItem);
router.get('/getAllPurchasedItems', SalesController.getAllPurchasedItems);

module.exports = router;