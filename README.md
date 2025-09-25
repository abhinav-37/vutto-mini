# Mini Vutto - Pre-owned Two-wheeler Marketplace

A full-stack web application for buying and selling pre-owned two-wheelers built with Node.js, Express, PostgreSQL, and React.

## Features

### Backend
- JWT-based authentication system
- RESTful API endpoints for bikes and authentication
- PostgreSQL database with proper indexing
- Input validation and error handling
- Secure password hashing with bcrypt

### Frontend
- Modern React application with routing
- Responsive design for mobile and desktop
- User authentication (login/register)
- Browse and search bikes by brand/model
- Add, edit, and delete bike listings
- View detailed bike information
- Contact sellers via email

## Tech Stack

**Backend:**
- Node.js with Express
- PostgreSQL database
- JWT for authentication
- bcryptjs for password hashing
- express-validator for input validation

**Frontend:**
- React 18 with Vite
- React Router for navigation
- Axios for API calls
- Custom CSS with responsive design

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Database Setup
1. Install and start PostgreSQL
2. Create a new database:
   ```sql
   CREATE DATABASE mini_vutto;
   ```

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your database credentials:
   ```
   PORT=5000
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=mini_vutto
   DB_USER=your_username
   DB_PASSWORD=your_password
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   ```

5. Start the backend server:
   ```bash
   npm run dev
   ```

The backend will run on http://localhost:5000 and automatically create the database tables.

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will run on http://localhost:3000.

### Running Both Servers
From the root directory, you can run both servers simultaneously:
```bash
npm run install-all  # Install all dependencies
npm run dev          # Start both backend and frontend
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Bikes
- `GET /api/bikes` - Get all bikes (with optional search)
- `GET /api/bikes/:id` - Get bike by ID
- `POST /api/bikes` - Create new bike (authenticated)
- `PUT /api/bikes/:id` - Update bike (authenticated, owner only)
- `DELETE /api/bikes/:id` - Delete bike (authenticated, owner only)

## Database Schema

### Users Table
- id (Primary Key)
- email (Unique)
- password (Hashed)
- name
- created_at

### Bikes Table
- id (Primary Key)
- brand
- model
- year
- price
- kilometers_driven
- location
- image_url
- seller_id (Foreign Key to users)
- created_at
- updated_at

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Browse Bikes**: View all available bikes on the home page
3. **Search**: Use the search bar to find bikes by brand or model
4. **View Details**: Click on any bike to see detailed information and seller contact
5. **Sell a Bike**: Use "Sell Your Bike" to add a new listing
6. **Manage Listings**: View and manage your listings in "My Listings"
7. **Edit/Delete**: Update or remove your bike listings as needed

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- Authorization checks for protected routes
- CORS configuration
- SQL injection prevention with parameterized queries

## Responsive Design

The application is fully responsive and works well on:
- Desktop computers
- Tablets
- Mobile phones

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request
