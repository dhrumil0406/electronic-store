const Inventory = require('../models/Inventory');
const Purchased = require('../models/PurchaseItems');


const decreaseInventoryQuantity = async (itemId, quantity) => {
    try {
        const item = await Inventory.findById(itemId);
        if (!item) {
            throw new Error('Inventory item not found');
        }

        if (item.quantity < quantity) {
            throw new Error('Insufficient inventory quantity');
        }

        item.quantity -= quantity;
        await item.save();
    } catch (error) {
        throw new Error(error.message);
    }
}

const purchaseItem = async (req, res) => {
    try {
        const { itemId, username, brand,item, quantity } = req.body;

        const inventoryItem = await Inventory.findById(itemId);
        const currentDate = new Date();
        const warrantyDate = new Date(currentDate);
        warrantyDate.setFullYear(currentDate.getFullYear() + inventoryItem.warranty);
        
        const newPurchase = new Purchased({ itemId, username, brand, item, quantity, warrantyDate });

        await decreaseInventoryQuantity(itemId, quantity);

        const savedPurchase = await newPurchase.save();
        if (savedPurchase.length === 0) {
            return res.status(400).json({
                message: 'Failed to purchase item'
            });
        }

        res.status(200).json({
            message: 'Item purchased successfully',
            data: savedPurchase
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

const getAllPurchasedItems = async (req, res) => {
    try {
        const items = await Purchased.find().sort({ purchaseDate: -1 });
        if (!items.length) {
            return res.status(404).json({
                message: 'No purchased items found'
            });
        }
        res.status(200).json({
            message: 'Purchased items retrieved successfully',
            data: items
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    purchaseItem,
    getAllPurchasedItems
};