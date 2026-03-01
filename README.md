# Fast-Food Backend API

A production-ready RESTful Backend API for a Fast-Food/E-Commerce ordering system built with Node.js, Express.js, MongoDB, and JWT authentication.

## Features

- 🔐 JWT-based authentication and authorization
- 👥 Role-based access control (User, Admin, Manager)
- 🛍️ Product management (CRUD operations)
- 📦 Order management system
- 🔒 Secure password hashing with bcrypt
- ✅ Input validation and error handling
- 📝 Clean architecture with MVC pattern

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **dotenv** - Environment configuration

## Project Structure

```
src/
 ├── controllers/     # Business logic handlers
 ├── models/          # MongoDB schemas
 ├── routes/          # API route definitions
 ├── middleware/      # Authentication & authorization
 ├── config/          # Database configuration
 ├── utils/           # Utility functions
 └── server.js        # Application entry point
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:
   ```env
   PORT=3000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/fastfood_db
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRE=7d
   ```

4. Start MongoDB (make sure MongoDB is running)

5. Run the server:
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication (`/api/auth`)

- `POST /api/auth/register` - Register a new user (Public)
- `POST /api/auth/login` - Login user (Public)

### Products (`/api/products`)

- `GET /api/products` - Get all products (Public)
- `GET /api/products/:id` - Get product by ID (Public)
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Orders (`/api/orders`)

- `POST /api/orders` - Create new order (User only)
- `GET /api/orders/my` - Get current user's orders (User only)
- `GET /api/orders` - Get all orders (Admin only)
- `PUT /api/orders/:id/status` - Update order status (Admin only)

## Usage Examples

### Register a User

```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login

```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

Response includes a JWT token that should be used in subsequent requests.

### Create Product (Admin)

```bash
POST /api/products
Authorization: Bearer <ADMIN_TOKEN>
Content-Type: application/json

{
  "name": "Burger",
  "description": "Delicious burger",
  "price": 9.99,
  "category": "Food",
  "isAvailable": true
}
```

### Create Order (User)

```bash
POST /api/orders
Authorization: Bearer <USER_TOKEN>
Content-Type: application/json

{
  "items": [
    {
      "product": "product_id_1",
      "quantity": 2
    },
    {
      "product": "product_id_2",
      "quantity": 1
    }
  ]
}
```

## Authentication

Include the JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## User Roles

- **user**: Can view products, place orders, and view their own orders
- **admin**: Can perform all operations including product management and order management
- **manager**: Similar to admin (can be extended as needed)

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error message here"
}
```

## Testing with Postman

1. Import the API endpoints into Postman
2. Start with `/api/auth/register` to create a user
3. Use `/api/auth/login` to get a JWT token
4. Copy the token and use it in the Authorization header for protected routes
5. Test all endpoints according to their access levels

## License

ISC
