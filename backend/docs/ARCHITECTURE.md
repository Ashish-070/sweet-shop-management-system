# Architecture Documentation

## Project Structure

### Entry Points
- **index.ts** - Application entry point
- **server.ts** - Server startup and graceful shutdown logic
- **app.ts** - Express application setup and middleware configuration

### Modules
Each module (auth, sweets, inventory) follows this structure:
- **Controller** - Request/response handling
- **Service** - Business logic
- **Routes** - API route definitions
- **DTO** - Data transfer objects
- **Models** - TypeScript interfaces
- **Tests** - Unit and integration tests

### Database Layer
- **Repository** - Data access objects
- **Migrations** - Schema management
- **Seeders** - Sample data population

### Utilities
- **jwt-utils** - JWT token generation and verification
- **validators** - Input validation functions
- **password-hash** - Password hashing and comparison

### Middleware
- **auth.middleware** - JWT authentication
- **error-handler.middleware** - Global error handling
- **logger.middleware** - Request/response logging
- **validation.middleware** - Input validation

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **Authentication**: JWT
- **Testing**: Jest + Supertest
- **Password Hashing**: bcryptjs

## Design Patterns

### MVC Pattern
Controllers handle HTTP requests, services contain business logic, and repositories manage database access.

### Transaction Management
Inventory operations use PostgreSQL transactions to ensure data consistency.

### Error Handling
Centralized error handling middleware processes all errors and returns consistent responses.

### Repository Pattern
Database operations are abstracted through repository classes for better testability and maintainability.
