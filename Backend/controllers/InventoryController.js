const Inventory = require('../models/Inventory');

// Add a new inventory item
const addInventoryItem = async (req, res) => {
    try {
        const { brand, item, warranty, batchNo, quantity } = req.body;

        const existsItem = await Inventory.findOne({ brand, item, batchNo });
        if (existsItem) {
            return res.status(404).json({
                message: 'Inventory item already exists'
            });
        }

        const newItem = new Inventory({ brand, item, warranty, batchNo, quantity });
        const savedItem = await newItem.save();
        if (savedItem.length === 0) {
            return res.status(400).json({
                message: 'Failed to add inventory item'
            });
        }
        res.status(200).json({
            message: 'Inventory item added successfully',
            data: savedItem
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all inventory items
const getAllInventoryItems = async (req, res) => {
    try {
        // order by brand
        const items = await Inventory.find().sort({ brand: 1 });
        if (!items.length) {
            return res.status(404).json({
                message: 'No inventory items found'
            });
        }
        res.status(200).json({
            message: 'Inventory items retrieved successfully',
            data: items
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get a single inventory item by ID
const getInventoryItemById = async (req, res) => {
    try {
        const item = await Inventory.findById(req.params.id);
        if (!item) {
            return res.status(404).json({
                message: 'Inventory item not found'
            });
        }
        res.status(200).json({
            message: 'Inventory item retrieved successfully',
            data: item
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Update an inventory item by ID
const updateInventoryItemById = async (req, res) => {
    try {

        const id = req.params.id;
        const updatedNewItem = req.body;
        const updatedItem = await Inventory.findByIdAndUpdate(
            id,
            updatedNewItem,
        );
        if (!updatedItem) {
            return res.status(404).json({
                message: 'Inventory item not found'
            });
        }
        res.status(200).json({
            message: 'Inventory item updated successfully',
            data: updatedItem
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete an inventory item by ID
const deleteInventoryItemById = async (req, res) => {
    try {
        const deletedItem = await Inventory.findByIdAndDelete(req.params.id);
        if (!deletedItem) {
            return res.status(404).json({
                message: 'Inventory item not found'
            });
        }
        res.status(200).json({
            message: 'Inventory item deleted successfully',
            data: deletedItem
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getInventoryByBrand = async (req, res) => {
    try {
        const result = await Inventory.aggregate([
            {
                $group: {
                    _id: "$brand",
                    totalQuantity: { $sum: "$quantity" }
                }
            },
            {
                $project: {
                    _id: 0,
                    brand: "$_id",
                    quantity: "$totalQuantity",
                }
            },
            { $sort: { brand: 1 } }
        ]);

        res.status(200).json({
            data: result
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getInventoryByItem = async (req, res) => {
    try {
        const result = await Inventory.aggregate([
            {
                $group: {
                    _id: "$item",
                    totalQuantity: { $sum: "$quantity" }
                }
            },
            {
                $project: {
                    _id: 0,
                    item: "$_id",
                    quantity: "$totalQuantity",
                }
            },
            { $sort: { item: 1 } }
        ]);

        res.status(200).json({
            data: result
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    addInventoryItem,
    getAllInventoryItems,
    getInventoryItemById,
    updateInventoryItemById,
    deleteInventoryItemById,
    getInventoryByBrand,
    getInventoryByItem
};