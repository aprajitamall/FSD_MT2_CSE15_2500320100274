
const express = require('express');
const mongoose = require('mongoose');

const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

const router = express.Router();

// 1. Place a new order
router.post('/', async (req, res) => {
    const reducedItems = [];
    let orderCreated = false;

    try {
        const { customerName } = req.body;

        if (!customerName || !customerName.trim()) {
            return res.status(400).json({
                message: 'Customer name is required'
            });
        }

        const cart = await Cart.findOne();

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                message: 'Cart is empty'
            });
        }

        let totalAmount = 0;
        const orderItems = [];

        // Check products and calculate total
        for (const item of cart.items) {
            const product = await Product.findById(item.product);

            if (!product) {
                return res.status(404).json({
                    message: 'Product not found'
                });
            }

            if (item.quantity > product.stock) {
                return res.status(400).json({
                    message: `Insufficient stock for ${product.name}`
                });
            }

            totalAmount += product.price * item.quantity;

            orderItems.push({
                product: product._id,
                quantity: item.quantity,
                price: product.price
            });
        }

        // Reduce stock after checking all products
        for (const item of orderItems) {
            const updatedProduct = await Product.findOneAndUpdate(
                {
                    _id: item.product,
                    stock: { $gte: item.quantity }
                },
                {
                    $inc: { stock: -item.quantity }
                },
                { new: true }
            );

            if (!updatedProduct) {
                throw new Error('Insufficient stock. Order could not be placed.');
            }

            reducedItems.push(item);
        }

        // Create order
        const order = await Order.create({
            customerName: customerName.trim(),
            items: orderItems,
            totalAmount,
            status: 'Placed'
        });

        orderCreated = true;

        // Clear cart after successful order
        cart.items = [];
        await cart.save();

        await order.populate('items.product');

        res.status(201).json({
            message: 'Order placed successfully',
            order
        });

    } catch (error) {

        // Restore stock if order creation failed
        if (!orderCreated) {
            for (const item of reducedItems) {
                await Product.updateOne(
                    { _id: item.product },
                    { $inc: { stock: item.quantity } }
                );
            }
        }

        res.status(400).json({
            message: error.message
        });
    }
});

// 2. Get all orders
router.get('/', async (req, res) => {
    try {
        const orders = await Order.find()
            .populate('items.product');

        res.status(200).json(orders);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 3. Get order by ID
router.get('/:id', async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid order ID'
            });
        }

        const order = await Order.findById(req.params.id)
            .populate('items.product');

        if (!order) {
            return res.status(404).json({
                message: 'Order not found'
            });
        }

        res.status(200).json(order);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 4. Update order status
router.patch('/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Invalid order ID'
            });
        }

        const allowedStatuses = [
            'Placed',
            'Shipped',
            'Delivered'
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid status. Use Placed, Shipped or Delivered'
            });
        }

        const order = await Order.findByIdAndUpdate(
            id,
            { status },
            {
                new: true,
                runValidators: true
            }
        ).populate('items.product');

        if (!order) {
            return res.status(404).json({
                message: 'Order not found'
            });
        }

        res.status(200).json({
            message: 'Order status updated successfully',
            order
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

module.exports = router;
