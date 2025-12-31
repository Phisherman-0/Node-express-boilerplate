# Node.js Express Boilerplate

A modern, production-ready Node.js Express boilerplate with custom JWT authentication, modern validation, and Sequelize ORM integration.

## 🚀 Features

- **Modern ES6+ JavaScript** with native ESM support
- **Express.js** web framework (v4.19+)
- **Custom JWT Authentication** (No Passport dependency)
- **Database Integration** with Sequelize ORM (MySQL)
- **Input Validation** with express-validator
- **Security Middleware** (Helmet v8, CORS, Rate Limiting)
- **Logging** with Winston
- **Error Handling** with centralized middleware
- **Code Quality** with ESLint 9 (Flat Config) and Prettier
- **Testing** with Jest
- **Environment Configuration** with dotenv
- **Graceful Shutdown** handling

## 📋 Prerequisites

- Node.js (>= 16.0.0)
- npm (>= 8.0.0)
- MySQL (>= 5.7)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd node-express-boilerplate
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   ```
   
   Update the `.env` file with your configuration:
   ```env
   NODE_ENV=development
   PORT=3000
   
   DB_HOST=localhost
   DB_PORT=3306
   DB_NAME=your_database_name
   DB_USERNAME=your_database_username
   DB_PASSWORD=your_database_password
   DB_DIALECT=mysql
   
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRES_IN=24h
   ```

4. **Database Setup**
   ```bash
   # Create your MySQL database
   mysql -u root -p
   CREATE DATABASE your_database_name;
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

## 📚 API Endpoints

### Authentication
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get current user profile (Protected)

### User Management (Admin only)
- `GET /api/users` - Get all users with pagination
- `GET /api/users/:userId` - Get user by ID
- `PUT /api/users/:userId` - Update user
- `DELETE /api/users/:userId` - Delete user

### System
- `GET /` - API information
- `GET /health` - Health check

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

## 🔧 Development

```bash
# Start development server
npm run dev

# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format
```

## 🚀 Production

```bash
# Start production server
npm start
```

## 📁 Project Structure

```
src/
├── config/
│   └── logger.js          # Winston logger setup
├── controllers/
│   ├── user.js            # User controller
│   ├── jwtAuth.js         # Custom JWT auth middleware
│   ├── errorHandler.js    # Error handling middleware
│   └── notFound.js        # 404 handler
├── models/
│   ├── index.js           # Database configuration & model loader
│   └── user.js            # User model
├── routes/
│   └── user.js            # User routes
└── index.js               # Application entry point
```

## 🔒 Security Features

- **Helmet.js** for modern security headers
- **Rate limiting** to prevent abuse
- **CORS** configuration
- **Custom JWT** token authentication
- **Password hashing** with bcryptjs
- **Input validation** and sanitization
- **SQL injection** protection with Sequelize

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment | `development` |
| `PORT` | Server port | `3000` |
| `DB_HOST` | Database host | `localhost` |
| `DB_PORT` | Database port | `3306` |
| `DB_NAME` | Database name | - |
| `DB_USERNAME` | Database username | - |
| `DB_PASSWORD` | Database password | - |
| `JWT_SECRET` | JWT secret key | - |
| `JWT_EXPIRES_IN` | JWT expiration | `24h` |
| `CORS_ORIGIN` | CORS origin | `http://localhost:3000` |

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you have any questions or need help, please open an issue or contact the maintainers.

---

**Happy Coding! 🎉**
