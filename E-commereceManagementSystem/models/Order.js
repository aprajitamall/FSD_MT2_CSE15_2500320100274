
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
    {
        customerName: {
            type: String,
            required: [true, 'Customer name is required'],
            trim: true
        },

        items: [
            {
                product: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'Product',
                    required: true
                },

                quantity: {
                    type: Number,
                    required: true,
                    min: [1, 'Quantity must be at least 1']
                },

                price: {
                    type: Number,
                    required: true,
                    min: [0, 'Price cannot be negative']
                }
            }
        ],

        totalAmount: {
            type: Number,
            required: true,
            min: 0
        },

        status: {
            type: String,
            enum: ['Placed', 'Shipped', 'Delivered'],
            default: 'Placed'
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
