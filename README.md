# 🍬 Sweet Shop Management System - Complete Monorepo

A production-grade full-stack application with advanced testing, migrations, seeders, CI/CD, and complete TypeScript implementation.

## 📋 Project Structure

```
sweet-shop-management-system/
├── PHASE-1-BACKEND/
│   └── backend/
│       ├── src/
│       │   ├── index.ts
│       │   ├── app.ts
│       │   ├── server.ts
│       │   ├── config/
│       │   ├── modules/
│       │   ├── database/
│       │   ├── utils/
│       │   └── middleware/
│       ├── tests/
│       │   ├── integration/
│       │   ├── fixtures/
│       │   └── setup.ts
│       ├── docs/
│       ├── jest.config.js
│       ├── package.json
│       └── tsconfig.json
│
├── frontend/
│   └── (React + Vite)
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

## 🚀 Quick Start

### Backend Setup
\`\`\`bash
cd PHASE-1-BACKEND/backend
npm install
npm run dev
\`\`\`

### Frontend Setup (if applicable)
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

### Run Tests
\`\`\`bash
cd PHASE-1-BACKEND/backend
npm test
\`\`\`

## 📚 Features

- ✅ TypeScript with strict mode
- ✅ Express.js backend
- ✅ PostgreSQL with custom repositories
- ✅ Database migrations
- ✅ Data seeders
- ✅ JWT authentication
- ✅ Role-based access control
- ✅ Jest unit & integration tests
- ✅ Docker support
- ✅ GitHub Actions CI/CD
- ✅ Comprehensive API documentation

## 🔗 API Documentation

See `PHASE-1-BACKEND/backend/docs/API.md`
