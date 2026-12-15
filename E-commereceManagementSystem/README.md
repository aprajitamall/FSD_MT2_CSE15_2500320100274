# E-Commerce Product & Order Management System

A RESTful API-based E-Commerce Management System developed using **Node.js, Express.js, MongoDB, and Mongoose**. This project provides APIs to manage products, shopping carts, and customer orders, including product stock management and order status tracking.

## Features

### 1. Product Management
- Add new products.
- Retrieve all products.
- Retrieve a product by ID.
- Update product details.
- Delete products.
- Validate product price and stock.

### 2. Shopping Cart Management
- Add products to the shopping cart.
- Retrieve cart details.
- Update product quantities.
- Remove products from the cart.
- Validate product availability and stock.
- Automatically populate product details.

### 3. Order Management
- Place orders using cart items.
- Retrieve all orders.
- Retrieve a specific order by ID.
- Calculate the total order amount automatically.
- Reduce product stock after successful order placement.
- Automatically clear the cart after placing an order.
- Update order status to `Placed`, `Shipped`, or `Delivered`.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| dotenv | Environment variable management |
| Postman / PowerShell | API testing |

## Project Structure

```text
E-commereceManagementSystem/
│
├── config/
│   └── db.js
│
├── models/
│   ├── Product.js
│   ├── Cart.js
│   └── Order.js
│
├── routes/
│   ├── productRoutes.js
│   ├── cartRoutes.js
│   └── orderRoutes.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm installed.
- MongoDB Atlas account or a local MongoDB installation.
- Git installed.

### Step 1: Clone the Repository

```bash
git clone https://github.com/aprajitamall/FSD_MT2_CSE15_2500320100274.git
```

### Step 2: Navigate to the Project Directory

```bash
cd E-commereceManagementSystem
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the project root directory.

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your MongoDB connection string.

### Step 5: Start the Server

For development:

```bash
npm run dev
```

For normal execution:

```bash
npm start
```

Expected output:

```text
MongoDB Connected Successfully
Server running on port 3000
```

## API Endpoints

Base URL:

```text
http://localhost:3000
```

### 1. Product Management APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/products` | Add a product |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by ID |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

**Example: Add a Product**

```json
{
  "name": "Laptop",
  "description": "HP Laptop",
  "price": 60000,
  "category": "Electronics",
  "stock": 15
}
```

### 2. Shopping Cart Management APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/cart` | Add a product to cart |
| GET | `/api/cart` | Retrieve cart details |
| PUT | `/api/cart/:productId` | Update product quantity |
| DELETE | `/api/cart/:productId` | Remove product from cart |

**Example: Add Product to Cart**

```json
{
  "productId": "PRODUCT_ID",
  "quantity": 2
}
```

**Example: Update Cart Quantity**

```json
{
  "quantity": 3
}
```

### 3. Order Management APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/orders` | Place a new order |
| GET | `/api/orders` | Retrieve all orders |
| GET | `/api/orders/:id` | Retrieve order by ID |
| PATCH | `/api/orders/:id/status` | Update order status |

**Example: Place an Order**

```json
{
  "customerName": "Aarav Sharma"
}
```

**Example: Update Order Status**

```json
{
  "status": "Shipped"
}
```

Allowed order statuses:
- `Placed`
- `Shipped`
- `Delivered`

## Business Logic

The system follows these important rules:

1. Product stock cannot be negative.
2. Cart quantity must be a positive integer.
3. Only existing products can be added to the cart.
4. An order cannot be placed when the cart is empty.
5. The order total is calculated using:

   `Total Amount = Product Price × Quantity`

6. Product stock is reduced after successful order placement.
7. The shopping cart is cleared after a successful order.
8. Order status can be updated to `Placed`, `Shipped`, or `Delivered`.

## HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | OK – Request successful |
| 201 | Created – Resource created successfully |
| 400 | Bad Request – Invalid input or validation error |
| 404 | Not Found – Requested resource not found |
| 500 | Internal Server Error |

## Testing

The APIs were tested using PowerShell HTTP requests.

The following operations were successfully verified:

- Product creation, retrieval, update, and deletion.
- Adding, retrieving, updating, and removing cart items.
- Successful order placement.
- Retrieving all orders and individual orders.
- Updating order status to Shipped and Delivered.
- Automatic stock reduction after order placement.
- Automatic cart clearing after order placement.

## Database

The project uses MongoDB with the database name:

```text
ecommerceDB
```

Mongoose automatically creates the following collections when documents are first saved:

- `products`
- `carts`
- `orders`

## Author

**Aprajita Mall**

B.Tech – Computer Science and Engineering  
ABES Engineering College

GitHub: [@aprajitamall](https://github.com/aprajitamall)

---

*Developed as part of the Full Stack Development (FSD) MT-2 practical assessment.*