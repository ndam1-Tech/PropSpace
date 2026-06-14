# PropSpace - Property Listing App

PropSpace is a full-stack web application where users can list, view, update, and delete properties for rent or sale. It includes user authentication, dynamic search filters, a personal dashboard to manage listings, and account/profile management.

## Tech Stack

- **Frontend:** React (Vite), React Router, Tailwind CSS, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (MongoDB Atlas) with Mongoose
- **Authentication:** JWT (JSON Web Tokens), bcrypt password hashing

## Features

### Authentication
- User registration with hashed passwords (bcrypt)
- JWT-based login and protected routes
- Persistent login via localStorage

### Account Management
- View and update profile (username, phone, avatar)
- Change password (requires current password verification)

### Property Listings
- Public feed of all properties, searchable/filterable by city, price range, and property type
- "My Listings" dashboard for authenticated users to view only their own properties
- Create, update, and delete listings (only by the listing's owner)
- Backend ownership checks prevent non-authors from modifying or deleting listings

## Project Structure

```
PropSpace/
├── server/                 # Express + MongoDB backend
│   ├── src/
│   │   ├── config/          # Database connection
│   │   ├── models/           # Mongoose schemas (User, Property)
│   │   ├── middleware/       # Auth (JWT) middleware
│   │   ├── controllers/       # Business logic
│   │   ├── routes/            # API route definitions
│   │   └── app.js
│   └── server.js
└── client/                 # React frontend
    └── src/
        ├── api/              # Axios instance with auth interceptor
        ├── components/       # Reusable UI components
        ├── context/          # Auth context (global state)
        ├── pages/            # Page-level components
        ├── App.jsx
        └── main.jsx
```

## API Endpoints

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Log in and receive a JWT token

### Users
- `GET /api/users/profile` - Get logged-in user's profile (protected)
- `PUT /api/users/profile` - Update profile info (protected)
- `PUT /api/users/change-password` - Change password (protected)

### Properties
- `GET /api/properties` - Get all properties (public, supports `city`, `minPrice`, `maxPrice`, `propertyType` query filters)
- `GET /api/properties/:id` - Get a single property (public)
- `GET /api/properties/my-listings` - Get properties owned by the logged-in user (protected)
- `POST /api/properties` - Create a new property (protected)
- `PUT /api/properties/:id` - Update a property (protected, owner only)
- `DELETE /api/properties/:id` - Delete a property (protected, owner only)

## Setup & Installation

### Backend
```bash
cd server
npm install
```

Create a `.env` file in `server/` with:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

Run the server:
```bash
npm run dev
```

### Frontend
```bash
cd client
npm install
npm run dev
```

The app will be available at `http://localhost:5173`, connecting to the backend at `http://localhost:5000`.

## HTTP Status Codes Used

- `200 OK` - Successful GET/PUT requests
- `201 Created` - Successful resource creation
- `400 Bad Request` - Invalid input or malformed data
- `401 Unauthorized` - Missing or invalid authentication token
- `403 Forbidden` - Authenticated but not authorized (e.g., editing another user's listing)
- `404 Not Found` - Resource does not exist
