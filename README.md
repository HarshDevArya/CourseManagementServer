# Server - Node.js/Express Backend

This is the backend API server built with Node.js, Express, and MongoDB for the MERN stack course management system.

## 🚀 Features

- **RESTful API**: Clean and consistent API endpoints.
- **Authentication**: JWT-based authentication system
- **Database**: MongoDB with Mongoose ODM
- **Validation**: Request validation using Joi schemas
- **Error Handling**: Centralized error handling middleware
- **Security**: CORS, helmet, and other security measures
- **Environment Configuration**: Environment-based configuration

## 📁 Project Structure

```
server/
├── src/
│   ├── middlewares/         # Express middlewares
│   │   ├── auth.js          # Authentication middleware
│   │   └── errorHandler.js  # Error handling middleware
│   ├── models/              # MongoDB models
│   │   ├── Course.js        # Course model
│   │   ├── Enrollment.js    # Enrollment model
│   │   └── User.js          # User model
│   ├── routes/              # API route handlers
│   │   ├── auth.routes.js   # Authentication routes
│   │   ├── course.routes.js # Course management routes
│   │   └── enrollment.routes.js # Enrollment routes
│   ├── utils/               # Utility functions
│   │   └── jwt.js           # JWT helper functions
│   ├── validators/          # Request validation schemas
│   │   ├── auth.schemas.js  # Auth validation schemas
│   │   └── course.schemas.js # Course validation schemas
│   └── app.js               # Main application file
├── package.json             # Dependencies and scripts
├── server_env.example       # Environment variables template
└── vercel.json              # Vercel deployment configuration
```

## 🛠️ Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **Joi** - Schema validation
- **bcryptjs** - Password hashing
- **cors** - Cross-origin resource sharing
- **helmet** - Security middleware

## 📦 Installation

1. Navigate to the server directory:

   ```bash
   cd server
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables:

   ```bash
   cp server_env.example .env
   ```

   Edit the `.env` file with your configuration:

   ```env
   PORT=5000
   MONGODB_URI=your uri
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   ```

## 🚀 Development

Start the development server:

```bash
npm run dev
```

The API server will be available at `http://localhost:5000`

## 🏗️ Production

Build and start the production server:

```bash
npm start
```

## 📋 Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run test` - Run tests (if configured)

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the server directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/course_management
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

### Database Setup

1. Install MongoDB locally or use MongoDB Atlas
2. Update the `MONGODB_URI` in your `.env` file
3. The application will automatically create collections on first run

## 📡 API Endpoints

### Authentication Routes (`/api/auth`)

- `POST /register` - User registration
- `POST /login` - User login
- `GET /profile` - Get user profile (protected)
- `PUT /profile` - Update user profile (protected)

### Course Routes (`/api/courses`)

- `GET /` - Get all courses
- `GET /:id` - Get course by ID
- `POST /` - Create new course (admin only)
- `PUT /:id` - Update course (admin only)
- `DELETE /:id` - Delete course (admin only)

### Enrollment Routes (`/api/enrollments`)

- `GET /` - Get user enrollments (protected)
- `POST /` - Enroll in a course (protected)
- `DELETE /:id` - Cancel enrollment (protected)

## 🔒 Authentication

The API uses JWT (JSON Web Tokens) for authentication:

1. **Registration**: Creates a new user account
2. **Login**: Returns a JWT token
3. **Protected Routes**: Require valid JWT in Authorization header
4. **Token Format**: `Bearer <token>`

### Example API Call

```javascript
// Login
const response = await fetch("/api/auth/login", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    email: "user@example.com",
    password: "password123",
  }),
});

const { token } = await response.json();

// Use token for protected routes
const profileResponse = await fetch("/api/auth/profile", {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});
```

## 🗄️ Database Models

### User Model

- `name` - User's full name
- `email` - Unique email address
- `password` - Hashed password
- `role` - User role (student/admin)
- `createdAt` - Account creation timestamp

### Course Model

- `title` - Course title
- `description` - Course description
- `instructor` - Course instructor name
- `duration` - Course duration
- `price` - Course price
- `createdBy` - Reference to user who created the course

### Enrollment Model

- `user` - Reference to enrolled user
- `course` - Reference to enrolled course
- `enrolledAt` - Enrollment timestamp
- `status` - Enrollment status

## 🔒 Security Features

- **Password Hashing**: bcryptjs for secure password storage
- **JWT Tokens**: Secure authentication tokens
- **CORS**: Cross-origin resource sharing configuration
- **Helmet**: Security headers
- **Input Validation**: Joi schema validation
- **Error Handling**: Centralized error handling

## 🚀 Deployment

This project is configured for deployment on Vercel. The `vercel.json` file contains the deployment configuration.

### Environment Variables for Production

Make sure to set these environment variables in your production environment:

- `MONGODB_URI` - Production MongoDB connection string
- `JWT_SECRET` - Strong secret key for JWT signing
- `NODE_ENV` - Set to 'production'

## 🧪 Testing

To run tests (if configured):

```bash
npm test
```

## 🤝 Contributing

1. Follow the existing code style
2. Add proper error handling
3. Implement input validation
4. Write clear API documentation
5. Test all endpoints

## 📄 License

This project is part of a MERN stack course management system.
