const mongoose = require('mongoose');

const purchasedSchema = new mongoose.Schema({
    itemId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Inventory',
        required: true
    },
    username:{
        type: String,
        required: true
    },
    brand:{
        type: String,
        required: true
    },
    item:{
        type: String,
        required: true
    },
    quantity:{
        type: Number,
        required: true
    },
    purchaseDate:{
        type: Date,
        required: true,
        default: Date.now
    },
    warrantyDate:{
        type: Date,
        required: true
    }
});

const Purchased = mongoose.model('Purchased', purchasedSchema);
module.exports = Purchased;