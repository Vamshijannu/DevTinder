# DevTinder API

A RESTful API for a developer networking platform (Tinder for developers).

## Features

- User authentication (signup, login, logout)
- User profile management
- Connection requests (send, accept, reject, ignore)
- User feed with pagination
- Connection management

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **Validator** - Input validation

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd DevTinder
```

2. Navigate to the backend directory:
```bash
cd backend
```

3. Install dependencies:
```bash
npm install
```

4. Create a `.env` file in the `backend` directory:
```bash
cp .env.example .env
```

5. Update the `.env` file with your configuration:
```env
PORT=7777
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
BCRYPT_SALT_ROUNDS=10
CORS_ORIGIN=*
```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:7777` (or the port specified in your `.env` file).

## API Endpoints

### Authentication

- `POST /api/signup` - Create a new user account
- `POST /api/login` - Login user
- `POST /api/logout` - Logout user

### Profile

- `GET /api/feed` - Get all users (feed)
- `GET /api/profile/view` - Get current user's profile (protected)
- `PATCH /api/profile/update` - Update user profile (protected)
- `PATCH /api/profile/resetPassword` - Reset password (protected)

### Connection Requests

- `POST /api/request/send/:status/:toUserId` - Send connection request (protected)
  - Status: `interested` or `ignored`
- `POST /api/request/review/:status/:id` - Review connection request (protected)
  - Status: `accepted` or `rejected`
- `GET /api/request/list` - Get all connection requests (protected)

### User

- `GET /api/user/requests/received` - Get received connection requests (protected)
- `GET /api/user/connections` - Get all connections (protected)
- `GET /api/user/feed` - Get user feed with pagination (protected)
  - Query params: `page` (default: 1), `limit` (default: 10, max: 50)

### Health Check

- `GET /health` - Server health check

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js       # Database configuration
│   ├── constants/
│   │   └── index.js          # Application constants
│   ├── middlewares/
│   │   ├── auth.js           # Authentication middleware
│   │   ├── errorHandler.js  # Error handling middleware
│   │   └── logger.js         # Request logging middleware
│   ├── models/
│   │   ├── user.js           # User model
│   │   └── request.js        # Connection request model
│   ├── routes/
│   │   ├── auth.js           # Authentication routes
│   │   ├── profile.js        # Profile routes
│   │   ├── request.js        # Connection request routes
│   │   └── user.js           # User routes
│   ├── utils/
│   │   └── validation.js     # Input validation utilities
│   ├── app.js                # Express app configuration
│   └── index.js              # Application entry point
├── .env.example              # Environment variables example
├── .gitignore               # Git ignore file
└── package.json             # Dependencies and scripts
```

## Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Secure HTTP-only cookies
- Input validation
- Environment variable configuration
- CORS configuration

## Error Handling

The API uses centralized error handling middleware that handles:
- Validation errors
- Duplicate key errors
- Invalid ID format errors
- JWT errors
- General server errors

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

ISC

## Author

Vamshi

