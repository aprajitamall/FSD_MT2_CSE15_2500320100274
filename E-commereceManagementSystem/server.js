require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');

const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();

// Middleware
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to E-Commerce Management System API'
    });
});

// Product routes
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
// Order routes
app.use('/api/orders', orderRoutes);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

// Start server
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
