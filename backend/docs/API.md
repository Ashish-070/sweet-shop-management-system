# Sweet Shop Management System - API Documentation

## Base URL
\`\`\`
http://localhost:5000/api
\`\`\`

## Authentication

All protected endpoints require a JWT token in the Authorization header:

\`\`\`
Authorization: Bearer <your_token>
\`\`\`

## Auth Endpoints

### Register User
\`\`\`
POST /auth/register
\`\`\`

**Request:**
\`\`\`json
{
  "email": "user@example.com",
  "password": "Password123",
  "confirmPassword": "Password123"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "userId": 1,
    "email": "user@example.com",
    "token": "eyJhbGci...",
    "role": "user"
  }
}
\`\`\`

### Login
\`\`\`
POST /auth/login
\`\`\`

**Request:**
\`\`\`json
{
  "email": "user@example.com",
  "password": "Password123"
}
\`\`\`

### Get Profile
\`\`\`
GET /auth/profile
Authorization: Bearer <token>
\`\`\`

## Sweets Endpoints

### Get All Sweets
\`\`\`
GET /sweets?page=1&limit=10
\`\`\`

### Get Sweet by ID
\`\`\`
GET /sweets/:id
\`\`\`

### Search Sweets
\`\`\`
GET /sweets/search?name=Cake&category=Cake&minPrice=0&maxPrice=100
\`\`\`

### Create Sweet (Admin)
\`\`\`
POST /sweets
Authorization: Bearer <admin_token>
\`\`\`

**Request:**
\`\`\`json
{
  "name": "New Sweet",
  "category": "Cake",
  "price": 9.99,
  "quantity": 50,
  "description": "Delicious new sweet"
}
\`\`\`

### Update Sweet (Admin)
\`\`\`
PUT /sweets/:id
Authorization: Bearer <admin_token>
\`\`\`

### Delete Sweet (Admin)
\`\`\`
DELETE /sweets/:id
Authorization: Bearer <admin_token>
\`\`\`

## Inventory Endpoints

### Purchase Sweet
\`\`\`
POST /inventory/:id/purchase
Authorization: Bearer <token>
\`\`\`

**Request:**
\`\`\`json
{
  "quantity": 5
}
\`\`\`

### Restock Sweet (Admin)
\`\`\`
POST /inventory/:id/restock
Authorization: Bearer <admin_token>
\`\`\`

**Request:**
\`\`\`json
{
  "quantity": 100,
  "reason": "Monthly restock"
}
\`\`\`

### Get Inventory History
\`\`\`
GET /inventory/:id/history?page=1&limit=20
Authorization: Bearer <token>
\`\`\`

## Error Responses

\`\`\`json
{
  "success": false,
  "error": {
    "status": 400,
    "message": "Validation failed",
    "timestamp": "2024-01-01T12:00:00.000Z"
  }
}
\`\`\`

## Status Codes

- 200: OK
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Internal Server Error
