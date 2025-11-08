const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
    brand:{
        type: String,
        required: true
    },
    item:{
        type: String,
        required: true
    },
    warranty:{
        type: Number,
        required: true
    },
    batchNo:{
        type: String,
        required: true
    },
    quantity:{
        type: Number,
        required: true,
        default: 0
    }
});

const Inventory = mongoose.model('Inventory', inventorySchema);
module.exports = Inventory;