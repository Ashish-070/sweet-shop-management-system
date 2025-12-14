# Sweet Shop Backend - PHASE 1

Production-ready Express.js backend with TypeScript, PostgreSQL, JWT auth, and comprehensive testing.

## 🚀 Quick Start

### 1. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 2. Setup Database
\`\`\`bash
npm run migrate
npm run seed
\`\`\`

### 3. Run Development Server
\`\`\`bash
npm run dev
\`\`\`

Server will start on `http://localhost:5000`

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build TypeScript
- `npm start` - Run production build
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Generate coverage report
- `npm run migrate` - Run migrations
- `npm run seed` - Seed database
- `npm run lint` - Run ESLint

## 📚 Documentation

- [API Documentation](./docs/API.md)
- [Database Schema](./docs/DATABASE-SCHEMA.md)
- [Architecture](./docs/ARCHITECTURE.md)

## 🧪 Testing

\`\`\`bash
npm test
\`\`\`

Jest will run all test files and generate coverage reports.

## 🗄️ Database

PostgreSQL connection requires:
- Host: localhost
- Port: 5432
- User: sweet_user
- Password: sweet_pass
- Database: sweet_shop

Configure in `.env`

## 📖 API Endpoints

### Auth
- POST `/api/auth/register` - Register user
- POST `/api/auth/login` - Login user
- GET `/api/auth/profile` - Get profile (auth required)

### Sweets
- GET `/api/sweets` - Get all sweets
- GET `/api/sweets/:id` - Get sweet by ID
- GET `/api/sweets/search` - Search sweets
- POST `/api/sweets` - Create sweet (auth required)
- PUT `/api/sweets/:id` - Update sweet (admin only)
- DELETE `/api/sweets/:id` - Delete sweet (admin only)

### Inventory
- POST `/api/inventory/:id/purchase` - Purchase sweet
- POST `/api/inventory/:id/restock` - Restock sweet (admin only)
- GET `/api/inventory/:id/history` - Get history

## ✨ Features

- ✅ TypeScript with strict mode
- ✅ JWT authentication
- ✅ Role-based access control
- ✅ PostgreSQL with transactions
- ✅ Database migrations & seeders
- ✅ Repository pattern
- ✅ Comprehensive testing
- ✅ Error handling
- ✅ Input validation
- ✅ CORS support
- ✅ Request logging

## 🔒 Security

- Password hashing with bcryptjs
- JWT token validation
- SQL injection prevention with parameterized queries
- CORS configuration
- Helmet security headers
- Request rate limiting ready

## 📦 Production Deployment

1. Build: `npm run build`
2. Set production environment variables
3. Run: `npm start`
4. Use reverse proxy (nginx)
5. Enable HTTPS
6. Monitor with logging service

---

Made with ❤️ for sweet shop management
