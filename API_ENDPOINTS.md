# API Endpoints Documentation

This document outlines the major REST endpoints available in the TechStore application, their expected payloads, and the expected outcomes and HTTP status codes when testing via tools like **Postman**.

**Base URL:** `http://localhost:3000/api`

---

## Authentication Overview

This API uses JWT (JSON Web Token) authentication for protected endpoints. 

**How to authenticate:**
1. Register a new user account using `POST /auth/register`
2. Login using `POST /auth/login` to receive a JWT token
3. Include the token in the `Authorization` header for protected endpoints:
   ```
   Authorization: Bearer <your_jwt_token>
   ```

**Protected Endpoints:**
- `POST /orders` - Place a new order (requires authentication)
- `GET /orders` - Get user's orders (requires authentication)
- `PATCH /orders/:orderId/cancel` - Cancel an order (requires authentication)
- `PATCH /orders/:orderId/status` - Manually update order status (requires authentication)

**Public Endpoints:**
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login
- `GET /products` - Get all products
- `GET /products/:id` - Get single product

---

## 1. Authentication Endpoints

### 1.1 Register User
Register a new user account.

- **Method:** `POST`
- **Endpoint:** `/auth/register`
- **Headers:** 
  - `Content-Type: application/json`
- **Payload (Body):**
```json
{
  "email": "testuser@example.com",
  "password": "strongpassword123",
  "name": "Test User",
  "gender": "Male",
  "dateOfBirth": "1990-01-01"
}
```

**Expected Outcomes:**
- **201 Created**: When registration is successful.
  ```json
  {
    "message": "User registered successfully"
  }
  ```
- **400 Bad Request**: If required fields (`email`, `password`, `name`) are missing.
  ```json
  {
    "message": "All fields are required"
  }
  ```
- **400 Bad Request**: If the user (email) already exists.
  ```json
  {
    "message": "User already exists"
  }
  ```

### 1.2 Login User
Authenticate a user and retrieve a JWT token.

- **Method:** `POST`
- **Endpoint:** `/auth/login`
- **Headers:** 
  - `Content-Type: application/json`
- **Payload (Body):**
```json
{
  "email": "testuser@example.com",
  "password": "strongpassword123"
}
```

**Expected Outcomes:**
- **200 OK**: On successful authentication. You will receive a JWT token that must be included in the `Authorization` header for protected endpoints (orders).
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiIsInR...",
    "user": {
      "id": "64bfc882f0c77...",
      "name": "Test User",
      "email": "testuser@example.com",
      "gender": "Male",
      "dateOfBirth": "1990-01-01"
    }
  }
  ```
  **⚠️ Important:** Copy the `token` value from the response. You will need to include it in the `Authorization` header as `Bearer <token>` for all protected endpoints (order-related endpoints).
  
- **400 Bad Request**: If credentials do not match or the user is not found.
  ```json
  {
    "message": "Invalid credentials"
  }
  ```

---

## 2. Product Endpoints

### 2.1 Get All Products
Retrieve the complete database of products.

- **Method:** `GET`
- **Endpoint:** `/products`
- **Headers:** `None` required.
- **Payload:** `None`

**Expected Outcomes:**
- **200 OK**: Returns an array of product objects.
  ```json
  [
    {
      "id": "64bfc882f0...",
      "name": "Premium Wireless Headphones",
      "price": 299,
      "description": "High-fidelity audio with noise cancellation.",
      "image": "https://...",
      "category": "Electronics",
      "createdAt": "2023-10-25T14:48:00.000Z",
      "updatedAt": "2023-10-25T14:48:00.000Z"
    },
    ...
  ]
  ```

### 2.2 Get Single Product
Retrieve details of a single product using its unique MongoDB ID.

- **Method:** `GET`
- **Endpoint:** `/products/:id` (Replace `:id` with an actual product ID from the `GET /products` list)
- **Headers:** `None` required.
- **Payload:** `None`

**Expected Outcomes:**
- **200 OK**: Returns the exact product requested.
  ```json
  {
    "id": "64bfc882f0...",
    "name": "Premium Wireless Headphones",
    "price": 299,
    "description": "High-fidelity audio with noise cancellation.",
    "image": "https://...",
    "category": "Electronics"
  }
  ```
- **404 Not Found**: If the product ID does not exist in the database.
  ```json
  {
    "message": "Product not found"
  }
  ```
- **500 Internal Server Error**: If the `:id` parameter is improperly formatted (not a valid MongoDB ObjectId).

### 2.3 Delete Product (Dummy Endpoint)
Delete a product by its ID. This is a dummy endpoint that returns a success message without actually deleting the product from the database.

- **Method:** `DELETE`
- **Endpoint:** `/products/:id` (Replace `:id` with an actual product ID)
- **Headers:** `None` required.
- **Payload:** `None`

**Expected Outcomes:**
- **200 OK**: Returns a success message. The product is NOT actually deleted from the database.
  ```json
  {
    "success": true,
    "message": "Product ID 64bfc882f0... deleted successfully"
  }
  ```

**Note:** This is a dummy endpoint for testing purposes. The product will still exist in the database after calling this endpoint. The server will log the message to the console but will not perform any database deletion.

---

## 3. Order Endpoints

**🔒 Authentication Required**: All order endpoints require authentication. You must include the JWT token received from login in the `Authorization` header.

### 3.1 Place an Order
Submit a new user order. The user ID is automatically extracted from the authentication token.

- **Method:** `POST`
- **Endpoint:** `/orders`
- **Headers:** 
  - `Content-Type: application/json`
  - `Authorization: Bearer <your_jwt_token_here>`
- **Payload (Body):**
```json
{
  "items": [
    {
      "productId": "64bfc882f0c77...",  // An actual product ID
      "quantity": 1,
      "productName": "Premium Wireless Headphones",
      "productPrice": 299
    }
  ],
  "total": 299,
  "paymentMethod": "VISA"
}
```

**Expected Outcomes:**
- **201 Created**: When the order is successfully saved.
  ```json
  {
    "message": "Order placed successfully",
    "order": {
      "userId": "64bfc882f0c7743d8a9...",
      "items": [
        {
          "productId": "64bfc882f0c77...",
          "quantity": 1,
          "productName": "Premium Wireless Headphones",
          "productPrice": 299,
          "_id": "6732f91a2..."
        }
      ],
      "total": 299,
      "date": "2026-03-25T11:29:03.000Z",
      "paymentMethod": "VISA",
      "status": "new",
      "_id": "6732f91a2...",
      "createdAt": "2026-03-25T11:29:03.000Z",
      "updatedAt": "2026-03-25T11:29:03.000Z",
      "id": "6732f91a2..."
    }
  }
  ```
- **400 Bad Request**: If `items` are missing or `items` array is empty.
  ```json
  {
    "message": "Invalid order data"
  }
  ```
- **401 Unautorders for the authenticated user. The user ID is automatically extracted from the authentication token.

- **Method:** `GET`
- **Endpoint:** `/orders`
- **Headers:** 
  - `Authorization: Bearer <your_jwt_token_here>`
- **Query Parameters:** None (user ID is extracted from the token)
- **Payload:** `None`

**Expected Outcomes:**
- **200 OK**: On success, returns an array of the user's orders (returns an empty array `[]` if no orders exist for that user).
  ```json
  [
    {
      "userId": "64bfc882f0c7743d8a9...",
      "items": [ ... ],
      "total": 299,
      "date": "2026-03-25T11:29:03.000Z",
      "paymentMethod": "VISA",
      "status": "new",
      "id": "6732f91a2..."
    }
  ]
  ```
- **401 Unauthorized**: If the authentication token is missing, invalid, or expired.
  ```json
  {
    "message": "Authentication required"
  }
  ```
  or
  ```json
  {
    "message": "Invalid or expired token"
  }
  ```

### 3.3 Cancel an Order
Cancel an existing order. Only orders with status "new" can be cancelled.

- **Method:** `PATCH`
- **Endpoint:** `/orders/:orderId/cancel` (Replace `:orderId` with the actual order ID)
- **Headers:** 
  - `Authorization: Bearer <your_jwt_token_here>`
- **Payload:** `None`

**Expected Outcomes:**
- **200 OK**: When the order is successfully cancelled.
  ```json
  {
    "message": "Order cancelled successfully",
    "order": {
      "userId": "64bfc882f0c7743d8a9...",
      "items": [ ... ],
      "total": 299,
      "date": "2026-03-25T11:29:03.000Z",
      "paymentMethod": "VISA",
      "status": "cancelled",
      "id": "6732f91a2..."
    }
  }
  ```
- **400 Bad Request**: If the order status is not "new" (already shipped, delivered, or cancelled).
  ```json
  {
    "message": "Cannot cancel order with status: shipped"
  }
  ```
- **403 Forbidden**: If the order does not belong to the authenticated user.
  ```json
  {
    "message": "Unauthorized to cancel this order"
  }
  ```
- **404 Not Found**: If the order ID does not exist.
  ```json
  {
    "message": "Order not found"
  }
  ```
- **401 Unauthorized**: If the authentication token is missing, invalid, or expired.
  ```json
  {
    "message": "Authentication required"
  }
  ```

---

## Order Status Flow

Orders in the system follow an automatic status progression:

1. **new** - Initial status when an order is placed. Orders can be cancelled while in this status.
2. **shipped** - Automatically updated after 1 day (24 hours) from order creation.
3. **delivered** - Automatically updated after 2 days (48 hours) from order creation.
4. **cancelled** - Manual status when a user cancels an order (only possible for "new" orders).

The system runs an automatic status update process every hour to transition orders through these statuses based on their creation time.

### 3.4 Manually Update Order Status
Manually update the status of an existing order. This allows you to override the automatic status progression.

- **Method:** `PATCH`
- **Endpoint:** `/orders/:orderId/status` (Replace `:orderId` with the actual order ID)
- **Headers:** 
  - `Content-Type: application/json`
  - `Authorization: Bearer <your_jwt_token_here>`
- **Payload (Body):**
```json
{
  "status": "shipped"
}
```

**Valid Status Values:**
- `new` - Order is newly placed
- `shipped` - Order has been shipped
- `delivered` - Order has been delivered
- `cancelled` - Order is cancelled

**Expected Outcomes:**
- **200 OK**: When the order status is successfully updated.
  ```json
  {
    "message": "Order status updated successfully",
    "order": {
      "userId": "64bfc882f0c7743d8a9...",
      "items": [ ... ],
      "total": 299,
      "date": "2026-03-25T11:29:03.000Z",
      "paymentMethod": "VISA",
      "status": "shipped",
      "id": "6732f91a2..."
    }
  }
  ```
- **400 Bad Request**: If the status field is missing.
  ```json
  {
    "message": "Status is required"
  }
  ```
- **400 Bad Request**: If an invalid status value is provided.
  ```json
  {
    "message": "Invalid status. Valid statuses are: new, shipped, delivered, cancelled"
  }
  ```
- **400 Bad Request**: If trying to update a cancelled order to another status.
  ```json
  {
    "message": "Cannot update a cancelled order"
  }
  ```
- **403 Forbidden**: If the order does not belong to the authenticated user.
  ```json
  {
    "message": "Unauthorized to update this order"
  }
  ```
- **404 Not Found**: If the order ID does not exist.
  ```json
  {
    "message": "Order not found"
  }
  ```
- **401 Unauthorized**: If the authentication token is missing, invalid, or expired.
  ```json
  {
    "message": "Authentication required"
  }
  ```
