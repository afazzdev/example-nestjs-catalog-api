# Catalog API - NestJS Backend

A robust and scalable RESTful API for managing an item catalog with categories, built with NestJS, TypeORM, and SQLite.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [Testing](#testing)
- [Docker Deployment](#docker-deployment)
- [Available Scripts](#available-scripts)
- [Business Rules](#business-rules)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

This is a comprehensive backend API for managing a simple catalog system with items and categories. The project demonstrates best practices in NestJS development, including proper validation, business logic implementation, comprehensive testing, and containerization.

## ✨ Features

- **CRUD Operations** for Items and Categories
- **Automatic Swagger/OpenAPI Documentation** at `/api`
- **Strict Input Validation** using `class-validator`
- **Business Rule Enforcement**:
  - Duplicate detection for unique titles and names
  - Default filtering for available items
  - Minimum price validation (≥ 0)
- **Comprehensive Testing**:
  - Unit tests for services and controllers
  - E2E tests for API endpoints
  - Code coverage reporting
- **Database Management** with TypeORM and SQLite
- **Docker Support** with multi-stage builds
- **Global API Prefix** (`/api/*`)
- **Error Handling** with proper HTTP status codes

## 🛠 Tech Stack

- **Framework**: [NestJS](https://nestjs.com/) v11
- **Language**: TypeScript
- **Database**: SQLite with [TypeORM](https://typeorm.io/) v0.3
- **Validation**: class-validator & class-transformer
- **Documentation**: Swagger/OpenAPI
- **Testing**: Jest & Supertest
- **Containerization**: Docker & Docker Compose
- **Code Quality**: ESLint & Prettier

## 📁 Project Structure

```
BinarNestJS/
├── src/
│   ├── app.module.ts              # Root application module
│   ├── main.ts                    # Application entry point with Swagger setup
│   ├── category/
│   │   ├── entities/
│   │   │   └── category.entity.ts # Category entity with timestamps
│   │   ├── dto/
│   │   │   ├── create-category.dto.ts
│   │   │   └── update-category.dto.ts
│   │   ├── category.service.ts
│   │   ├── category.controller.ts
│   │   ├── category.module.ts
│   │   ├── category.service.spec.ts
│   │   └── category.controller.spec.ts
│   └── item/
│       ├── entities/
│       │   └── item.entity.ts     # Item entity with relations
│       ├── dto/
│       │   ├── create-item.dto.ts
│       │   └── update-item.dto.ts
│       ├── item.service.ts
│       ├── item.controller.ts
│       ├── item.module.ts
│       ├── item.service.spec.ts
│       └── item.controller.spec.ts
├── test/                          # E2E tests
├── Dockerfile                     # Multi-stage Docker build
├── docker-compose.yml
└── catalog.db                     # SQLite database file

```

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x
- **Docker** (optional, for containerized deployment)

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd BinarNestJS
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

### Environment Variables

Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=3000
```

See [.env.example](.env.example) for reference.

### Running the Application

#### Development Mode (with watch)
```bash
npm run start:dev
```

#### Production Mode
```bash
npm run build
npm run start:prod
```

#### Debug Mode
```bash
npm run start:debug
```

The API will be available at:
- **API Endpoints**: `http://localhost:3000/api`
- **Swagger UI**: `http://localhost:3000/api` (interactive API documentation)

## 📚 API Documentation

Once the application is running, visit `http://localhost:3000/api` to access the interactive Swagger documentation.

### API Endpoints

#### Categories

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/category` | Get all categories |
| GET | `/api/category/:id` | Get category by ID |
| POST | `/api/category` | Create new category |
| PATCH | `/api/category/:id` | Update category |
| DELETE | `/api/category/:id` | Delete category |

#### Items

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/item` | Get all items (available by default) |
| GET | `/api/item/:id` | Get item by ID |
| POST | `/api/item` | Create new item |
| PATCH | `/api/item/:id` | Update item |
| DELETE | `/api/item/:id` | Delete item |

### Example Requests

#### Create a Category
```bash
curl -X POST http://localhost:3000/api/category \
  -H "Content-Type: application/json" \
  -d '{"name": "Electronics"}'
```

#### Create an Item
```bash
curl -X POST http://localhost:3000/api/item \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Laptop",
    "category": "ELECTRONICS",
    "price": 999.99,
    "isAvailable": true
  }'
```

#### Get All Available Items
```bash
curl http://localhost:3000/api/item
```

## 🗄 Database Schema

### Category Entity

| Field | Type | Constraints |
|-------|------|-------------|
| id | number | Primary Key, Auto-increment |
| name | string | Unique, Not Null |
| createdAt | Date | Auto-generated |
| updatedAt | Date | Auto-updated |
| items | Item[] | One-to-Many relationship |

### Item Entity

| Field | Type | Constraints |
|-------|------|-------------|
| id | number | Primary Key, Auto-increment |
| title | string | Unique, Not Null |
| categoryId | number | Foreign Key |
| price | number | Min: 0 |
| isAvailable | boolean | Default: true |
| category | Category | Many-to-One relationship |

## 🧪 Testing

### Run Unit Tests
```bash
npm run test
```

### Run E2E Tests
```bash
npm run test:e2e
```

### Run Tests with Coverage
```bash
npm run test:cov
```

### Watch Mode (for TDD)
```bash
npm run test:watch
```

Coverage reports will be generated in the `./coverage` directory.

## 🐳 Docker Deployment

### Build and Run with Docker Compose
```bash
docker-compose up -d
```

### Build Docker Image Manually
```bash
docker build -t catalog-api .
```

### Run Docker Container
```bash
docker run -p 3000:3000 catalog-api
```

The Docker setup uses a **multi-stage build** to optimize the final image size:
- **Builder stage**: Compiles TypeScript to JavaScript
- **Production stage**: Runs only the compiled code with production dependencies

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run build` | Build the application |
| `npm run start` | Start the application |
| `npm run start:dev` | Start in watch mode |
| `npm run start:debug` | Start in debug mode |
| `npm run start:prod` | Start production build |
| `npm run format` | Format code with Prettier |
| `npm run lint` | Lint and fix code with ESLint |
| `npm run test` | Run unit tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:cov` | Run tests with coverage |
| `npm run test:e2e` | Run end-to-end tests |

## 📝 Business Rules

1. **Unique Constraints**:
   - Category names must be unique
   - Item titles must be unique

2. **Validation Rules**:
   - All required fields must be provided
   - Price must be >= 0
   - Category must be a valid enum value (ELECTRONICS, CLOTHING, FOOD)

3. **Default Behavior**:
   - New items have `isAvailable` set to `true` by default
   - GET `/api/item` returns only available items by default

4. **Request Validation**:
   - `whitelist: true` - strips non-whitelisted properties
   - `forbidNonWhitelisted: true` - throws error for unknown properties
   - `transform: true` - automatically transforms payloads to DTO instances

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is unlicensed and available for educational purposes.

---

**Built with ❤️ using NestJS**

For more information about NestJS, visit the [official documentation](https://docs.nestjs.com).
