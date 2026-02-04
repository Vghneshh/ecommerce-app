# E-Commerce Application

A full-stack e-commerce platform built with React (frontend) and Node.js/Express (backend) with MySQL database.

## Features

### User Features
- User Registration & Login
- Browse Products by Category
- View Product Details
- Add Products to Cart
- Checkout & Order Placement
- View Order History
- User Dashboard

### Admin Features
- Dashboard Overview
- Manage Products (Add, Edit, Delete)
- Manage Categories
- Manage Users
- View Orders & Order Details
- Product Stock Management

### General Features
- Authentication with JWT Tokens
- Responsive Design with Material-UI
- Secure Password Hashing (bcryptjs)
- RESTful API Backend
- Product Search & Filtering
- About Page with Company Info

## Tech Stack

### Frontend
- React 18
- Material-UI (MUI)
- React Router
- Axios for API calls

### Backend
- Node.js
- Express.js
- MySQL
- JWT Authentication
- bcryptjs for Password Hashing

### Database
- MySQL 8.0+

## Project Structure

```
E_Commerce/
├── frontend/                 # React application
│   ├── public/
│   ├── src/
│   │   ├── Components/      # Reusable components
│   │   ├── Pages/
│   │   │   ├── Admin/       # Admin pages
│   │   │   ├── User/        # User pages
│   │   │   ├── Login.js
│   │   │   └── Register.js
│   │   ├── services/        # API service
│   │   └── App.js
│   └── package.json
├── backend/                  # Express.js API
│   ├── server.js            # Main server file
│   ├── init-db.js           # Database initialization
│   ├── init-db.sql          # SQL schema
│   ├── seed-products.js     # Sample products data
│   └── package.json
├── SETUP_GUIDE.md           # Setup instructions
└── README.md                # This file
```

## Installation & Setup

### Prerequisites
- Node.js (v14+)
- MySQL (v8.0+)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=ecom
PORT=3003
JWT_SECRET=your_jwt_secret_key
```

4. Initialize the database:
```bash
npm run init-db
```

5. Start the backend server:
```bash
npm start
```

The backend will run on `http://localhost:3003`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Default Test Credentials

### Admin Account
- Email: `admin@test.com`
- Password: `admin123`

### User Account
- Email: `user@test.com`
- Password: `user123`

## API Endpoints

### Authentication
- `POST /register` - Register new user
- `POST /login` - Login user

### Products
- `GET /products` - Get all products
- `GET /products/:id` - Get product by ID
- `POST /products` - Create product (Admin)
- `PUT /products/:id` - Update product (Admin)
- `DELETE /products/:id` - Delete product (Admin)

### Orders
- `GET /orders` - Get user orders
- `POST /orders` - Create order
- `GET /orders/:id` - Get order details

### Categories
- `GET /categories` - Get all categories
- `POST /categories` - Create category (Admin)

## Database Schema

### Users Table
- id (Primary Key)
- name
- email (Unique)
- password (hashed)
- role (user/admin)
- created_at, updated_at

### Products Table
- id (Primary Key)
- name
- description
- price
- category_id (Foreign Key)
- stock
- image_url
- currency

### Orders Table
- id (Primary Key)
- user_id (Foreign Key)
- total_amount
- status
- shipping_address
- created_at, updated_at

### Categories Table
- id (Primary Key)
- name
- description

## Running Scripts

### Backend Scripts
```bash
npm start          # Start development server with nodemon
npm run init-db    # Initialize database with tables
npm run reset-db   # Reset database
```

### Frontend Scripts
```bash
npm start          # Start development server
npm run build      # Build for production
npm run test       # Run tests
```

## Environment Variables

### Backend (.env)
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=ecom
PORT=3003
JWT_SECRET=your_secret_key
```

### Frontend (src/services/api.js)
Backend API URL is set to `http://localhost:3003`

## Features in Detail

### Authentication
- User registration with email and password
- Secure login with JWT tokens
- Token stored in localStorage
- Role-based access control (User/Admin)

### Product Management
- View all products with pagination
- Filter by category
- Add to cart functionality
- Product details view

### Cart & Checkout
- Add/remove items from cart
- Quantity management
- Checkout form with validation
- Order confirmation

### Admin Dashboard
- View statistics
- Manage products and inventory
- Manage users
- View and manage orders

## Troubleshooting

### Database Connection Issues
- Ensure MySQL is running
- Check DB credentials in `.env`
- Run `npm run init-db` again

### Port Already in Use
- Backend: Change PORT in `.env`
- Frontend: Set PORT environment variable: `PORT=3001 npm start`

### Module Not Found
- Delete `node_modules` folder
- Delete `package-lock.json`
- Run `npm install` again

## Future Enhancements
- Payment gateway integration (Stripe/PayPal)
- Email notifications
- Product reviews and ratings
- Wishlist feature
- Advanced search and filters
- Real-time notifications
- Admin analytics dashboard
- Mobile app version

## Contributing
Feel free to fork this project and submit pull requests for improvements.

## License
ISC

## Contact
For support or inquiries, please contact: support@flipkartclone.com

## Author
Vghneshh

---
**Last Updated:** February 4, 2026
