# E-Commerce Web Application

This is a full-stack E-Commerce web application built with the MERN stack (MongoDB, Express.js, React, Node.js).

-----------------------------------------------
## 📁 Project Structure
ecommerce/
├── admin/    # Admin panel to manage products
├── frontend/ # Customer facing e-commerce website
├── backend/  # Express server with API and MongoDB

--> FEACTURES
----------------------------------------------
### Frontend (React)
- User registration and login
- Product listing and filtering
- Cart functionality
- Order placement
----------------------------------------------
### Admin Panel (React)
- Product management (Add, Edit, Delete)
- View all orders
- View customer details
----------------------------------------------
### Backend (Node.js + Express)
- RESTful APIs for frontend and admin
- JWT-based authentication
- MongoDB database with Mongoose
----------------------------------------------
## ⚙️ Technologies Used
- React.js
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- CSS
- -------------------------------------------
# Start backend server
cd backend
nodemon index.js

# In a new terminal, start frontend
cd ../frontend
npm start

# In another terminal, start admin panel
cd ../admin
npm start

=============================================
API Endpoints (Backend)
| Method | Endpoint      | Description         |
| ------ | ------------- | ------------------- |
| POST   | `/register`   | Register a new user |
| POST   | `/login`      | Login user          |
| GET    | `/allproduct` | Get all products    |
| POST   | `/addproduct` | Add product (admin) |
| POST   | `/addtocart`  | Add to Cart         |




