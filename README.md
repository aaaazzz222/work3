# CulinaryCanvas

A secure RESTful API for personal recipe management built with Node.js, Express, and MongoDB. Users can register accounts, authenticate with JWT tokens, and manage their own recipes with full CRUD operations.

## Features

- User authentication (register/login) with bcrypt password hashing
- JWT-based authorization
- Full CRUD operations for recipes
- User-specific recipe management (users can only access their own recipes)
- MVC architecture pattern
- Comprehensive error handling
- Input validation with Mongoose schemas
- Secure password storage

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **Password Encryption:** bcryptjs
- **Environment Variables:** dotenv

## Project Structure

```
CulinaryCanvas/
├── config/
│   └── db.js                 # Database connection
├── controllers/
│   ├── authController.js     # User authentication logic
│   └── recipeController.js   # Recipe CRUD logic
├── middleware/
│   ├── authMiddleware.js     # JWT verification
│   └── errorHandler.js       # Global error handling
├── models/
│   ├── User.js               # User schema
│   └── Recipe.js             # Recipe schema
├── routes/
│   ├── userRoutes.js         # User routes
│   └── recipeRoutes.js       # Recipe routes
├── .env                      # Environment variables
├── .env.example              # Example environment variables
├── .gitignore                # Git ignore file
├── package.json              # Project dependencies
├── server.js                 # Application entry point
└── README.md                 # Documentation
```

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### Step 1: Clone or Download the Project

```bash
cd CulinaryCanvas
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file in the root directory (or copy from `.env.example`):

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/culinarycanvas

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
```

**Important:** Change `JWT_SECRET` to a strong, unique value in production!

### Step 4: Start MongoDB

Make sure MongoDB is running on your system:

```bash
# For macOS (using Homebrew)
brew services start mongodb-community

# For Linux
sudo systemctl start mongod

# For Windows
# Start MongoDB service from Services application
```

Or use MongoDB Atlas (cloud database) by updating `MONGODB_URI` in `.env`:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/culinarycanvas
```

### Step 5: Start the Server

```bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
```

The server should start on `http://localhost:5000`

## API Documentation

### Base URL

```
http://localhost:5000/api
```

### Authentication

Protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

---

## API Endpoints

### User Authentication

#### 1. Register New User

**POST** `/api/users/register`

**Request Body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "username": "johndoe",
      "email": "john@example.com"
    }
  }
}
```

#### 2. Login User

**POST** `/api/users/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "username": "johndoe",
      "email": "john@example.com"
    }
  }
}
```

#### 3. Get Current User Profile

**GET** `/api/users/me`

**Headers:** `Authorization: Bearer <token>`

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "username": "johndoe",
      "email": "john@example.com",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  }
}
```

---

### Recipe Management (All require authentication)

#### 1. Create New Recipe

**POST** `/api/recipes`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "title": "Spaghetti Carbonara",
  "ingredients": [
    "400g spaghetti",
    "200g pancetta",
    "4 eggs",
    "100g Parmesan cheese",
    "Black pepper",
    "Salt"
  ],
  "instructions": "1. Cook pasta according to package directions. 2. Fry pancetta until crispy. 3. Mix eggs and cheese. 4. Combine all ingredients while pasta is hot.",
  "prepTime": 30
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Recipe created successfully",
  "data": {
    "recipe": {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Spaghetti Carbonara",
      "ingredients": ["400g spaghetti", "200g pancetta", "4 eggs", "100g Parmesan cheese", "Black pepper", "Salt"],
      "instructions": "1. Cook pasta according to package directions...",
      "prepTime": 30,
      "author": {
        "_id": "507f1f77bcf86cd799439011",
        "username": "johndoe",
        "email": "john@example.com"
      },
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  }
}
```

#### 2. Get All User's Recipes

**GET** `/api/recipes`

**Headers:** `Authorization: Bearer <token>`

**Success Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": {
    "recipes": [
      {
        "_id": "507f1f77bcf86cd799439012",
        "title": "Spaghetti Carbonara",
        "ingredients": ["400g spaghetti", "200g pancetta", "..."],
        "instructions": "1. Cook pasta...",
        "prepTime": 30,
        "author": {
          "_id": "507f1f77bcf86cd799439011",
          "username": "johndoe",
          "email": "john@example.com"
        },
        "createdAt": "2024-01-15T10:30:00.000Z",
        "updatedAt": "2024-01-15T10:30:00.000Z"
      }
    ]
  }
}
```

#### 3. Get Single Recipe

**GET** `/api/recipes/:id`

**Headers:** `Authorization: Bearer <token>`

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "recipe": {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Spaghetti Carbonara",
      "ingredients": ["400g spaghetti", "200g pancetta", "..."],
      "instructions": "1. Cook pasta...",
      "prepTime": 30,
      "author": {
        "_id": "507f1f77bcf86cd799439011",
        "username": "johndoe",
        "email": "john@example.com"
      },
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  }
}
```

#### 4. Update Recipe

**PUT** `/api/recipes/:id`

**Headers:** `Authorization: Bearer <token>`

**Request Body:** (all fields optional)
```json
{
  "title": "Updated Recipe Title",
  "prepTime": 25
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Recipe updated successfully",
  "data": {
    "recipe": {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Updated Recipe Title",
      "ingredients": ["400g spaghetti", "200g pancetta", "..."],
      "instructions": "1. Cook pasta...",
      "prepTime": 25,
      "author": {
        "_id": "507f1f77bcf86cd799439011",
        "username": "johndoe",
        "email": "john@example.com"
      },
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T11:00:00.000Z"
    }
  }
}
```

#### 5. Delete Recipe

**DELETE** `/api/recipes/:id`

**Headers:** `Authorization: Bearer <token>`

**Success Response (200):**
```json
{
  "success": true,
  "message": "Recipe deleted successfully",
  "data": {}
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "message": "Error message here"
}
```

Common HTTP status codes:

- `400` - Bad Request (validation errors, missing fields)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden (trying to access another user's recipe)
- `404` - Not Found (resource doesn't exist)
- `500` - Server Error

---

## Testing the API

### Option 1: Using cURL

**Register a user:**
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

**Create a recipe (replace TOKEN with your JWT):**
```bash
curl -X POST http://localhost:5000/api/recipes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"title":"Test Recipe","ingredients":["ingredient1","ingredient2"],"instructions":"Test instructions","prepTime":15}'
```

**Get all recipes:**
```bash
curl -X GET http://localhost:5000/api/recipes \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Option 2: Using Postman

1. Import the API endpoints into Postman
2. Set up environment variable for token
3. Test each endpoint sequentially:
   - Register a user
   - Login and save the token
   - Use token to test recipe endpoints

### Option 3: Using VS Code REST Client

Create a file `test.http` in your project:

```http
### Register User
POST http://localhost:5000/api/users/register
Content-Type: application/json

{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123"
}

### Login User
POST http://localhost:5000/api/users/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}

### Create Recipe (replace TOKEN)
POST http://localhost:5000/api/recipes
Content-Type: application/json
Authorization: Bearer YOUR_TOKEN_HERE

{
  "title": "Chocolate Cake",
  "ingredients": ["flour", "sugar", "cocoa", "eggs"],
  "instructions": "Mix and bake at 350F for 30 minutes",
  "prepTime": 45
}

### Get All Recipes
GET http://localhost:5000/api/recipes
Authorization: Bearer YOUR_TOKEN_HERE
```

---

## Security Features

1. **Password Encryption**: All passwords are hashed using bcrypt with salt rounds
2. **JWT Authentication**: Secure token-based authentication
3. **Authorization**: Users can only access and modify their own recipes
4. **Input Validation**: Mongoose schema validation prevents invalid data
5. **Error Handling**: Consistent error responses without exposing sensitive info
6. **CORS Configuration**: Ready for cross-origin requests

---

## Development

### Scripts

- `npm start` - Start the server in production mode
- `npm run dev` - Start the server with nodemon (auto-restart on changes)

### Environment Variables

Ensure these are set in your `.env` file:

- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment mode (development/production)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT signing
- `JWT_EXPIRE` - Token expiration time (e.g., 7d, 24h)

---

## Troubleshooting

### MongoDB Connection Error

**Problem:** `Error: connect ECONNREFUSED 127.0.0.1:27017`

**Solution:**
- Make sure MongoDB is running: `brew services start mongodb-community` (macOS)
- Check if MongoDB port (27017) is not blocked
- Verify `MONGODB_URI` in `.env` is correct

### JWT Token Error

**Problem:** `Invalid token` or `Token expired`

**Solution:**
- Make sure you're including the token in Authorization header
- Token format should be: `Bearer <token>`
- Login again to get a fresh token

### Port Already in Use

**Problem:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solution:**
- Change PORT in `.env` to another value (e.g., 5001)
- Or kill the process using port 5000: `lsof -ti:5000 | xargs kill -9`

---

## License

ISC

---

## Author

Created as part of a Node.js backend development course project.

---

## Future Enhancements

- Add recipe categories and tags
- Implement recipe search and filtering
- Add recipe ratings and comments
- Upload recipe images
- Share recipes with other users
- Export recipes to PDF
