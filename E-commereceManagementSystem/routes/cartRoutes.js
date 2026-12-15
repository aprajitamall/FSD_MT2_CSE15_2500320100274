
const express = require('express');
const mongoose = require('mongoose');

const Cart = require('../models/Cart');
const Product = require('../models/Product');

const router = express.Router();

// 1. Add a product to the cart
router.post('/', async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        if (!mongoose.isValidObjectId(productId)) {
            return res.status(400).json({
                message: 'Invalid product ID'
            });
        }

        if (!Number.isInteger(quantity) || quantity <= 0) {
            return res.status(400).json({
                message: 'Quantity must be a positive integer'
            });
        }

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        let cart = await Cart.findOne();

        if (!cart) {
            cart = new Cart({ items: [] });
        }

        const existingItem = cart.items.find(
            item => item.product.toString() === productId
        );

        const newQuantity = existingItem
            ? existingItem.quantity + quantity
            : quantity;

        if (newQuantity > product.stock) {
            return res.status(400).json({
                message: 'Insufficient product stock'
            });
        }

        if (existingItem) {
            existingItem.quantity = newQuantity;
        } else {
            cart.items.push({
                product: productId,
                quantity
            });
        }

        await cart.save();
        await cart.populate('items.product');

        res.status(200).json({
            message: 'Product added to cart successfully',
            cart
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// 2. Get cart details
router.get('/', async (req, res) => {
    try {
        const cart = await Cart.findOne().populate('items.product');

        res.status(200).json(
            cart || { items: [] }
        );

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 3. Update product quantity in cart
router.put('/:productId', async (req, res) => {
    try {
        const { productId } = req.params;
        const { quantity } = req.body;

        if (!mongoose.isValidObjectId(productId)) {
            return res.status(400).json({
                message: 'Invalid product ID'
            });
        }

        if (!Number.isInteger(quantity) || quantity <= 0) {
            return res.status(400).json({
                message: 'Quantity must be a positive integer'
            });
        }

        const cart = await Cart.findOne();

        if (!cart) {
            return res.status(404).json({
                message: 'Cart not found'
            });
        }

        const item = cart.items.find(
            item => item.product.toString() === productId
        );

        if (!item) {
            return res.status(404).json({
                message: 'Product not found in cart'
            });
        }

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        if (quantity > product.stock) {
            return res.status(400).json({
                message: 'Insufficient product stock'
            });
        }

        item.quantity = quantity;

        await cart.save();
        await cart.populate('items.product');

        res.status(200).json({
            message: 'Cart quantity updated successfully',
            cart
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// 4. Remove a product from the cart
router.delete('/:productId', async (req, res) => {
    try {
        const { productId } = req.params;

        if (!mongoose.isValidObjectId(productId)) {
            return res.status(400).json({
                message: 'Invalid product ID'
            });
        }

        const cart = await Cart.findOne();

        if (!cart) {
            return res.status(404).json({
                message: 'Cart not found'
            });
        }

        const initialLength = cart.items.length;

        cart.items = cart.items.filter(
            item => item.product.toString() !== productId
        );

        if (cart.items.length === initialLength) {
            return res.status(404).json({
                message: 'Product not found in cart'
            });
        }

        await cart.save();
        await cart.populate('items.product');

        res.status(200).json({
            message: 'Product removed from cart successfully',
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
