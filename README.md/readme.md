# CodeAlpha E-Commerce Store

## Project Overview

This project is developed as part of the CodeAlpha Full Stack Development Internship.

The application is a simple E-Commerce Store where users can browse products, view product details, add products to the cart, register/login, and place orders.

## Features

* User Registration
* User Login
* Product Listing
* Product Details Page
* Shopping Cart
* Order Processing
* MongoDB Database Integration
* REST API using Express.js
* Responsive User Interface

## Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

## Project Structure

ecommerce-store/

frontend/

* index.html
* products.html
* product.html
* cart.html
* login.html
* register.html
* css/style.css
* js/app.js
* js/cart.js
* js/auth.js

backend/

* server.js
* config/db.js
* models/User.js
* models/Product.js
* models/Order.js
* routes/authRoutes.js
* routes/productRoutes.js
* routes/orderRoutes.js

## Installation

### Clone Repository

git clone https://github.com/yourusername/CodeAlpha_EcommerceStore.git

### Install Dependencies

cd backend

npm install

### Start MongoDB

Make sure MongoDB is running locally.

### Run Server

npm start

Server will run at:

http://localhost:5000

## API Endpoints

### Authentication

POST /api/auth/register

POST /api/auth/login

### Products

GET /api/products

### Orders

POST /api/orders

## Future Improvements

* JWT Authentication
* Payment Gateway Integration
* Product Search
* Wishlist Feature
* Admin Dashboard
* Product Categories

## Author

Pritam Pal

CodeAlpha Full Stack Development Internship Project
