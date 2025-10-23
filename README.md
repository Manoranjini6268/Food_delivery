# Online Survey Application - MERN Stack

A full-stack survey application with admin panel and user interface built using MongoDB, Express.js, React, and Node.js.

## Features

### Admin Panel
- Add/Edit/Delete survey questions
- View all submitted responses
- Admin authentication

### User Interface
- Get 5 random questions from a pool of 10 diverse questions
- Questions include multiple-choice, text, and rating types
- Submit answers with validation
- View submission confirmation
- User authentication to track submissions
- **One submission per user** - Users can only submit the survey once
- Dashboard shows submission status
- Prevents duplicate submissions even after logout/login

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or connection string)
- npm or yarn

## Installation

1. Clone the repository
2. Install backend dependencies:
   ```bash
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd client
   npm install
   cd ..
   ```

   Or use the combined command:
   ```bash
   npm run install-all
   ```

4. Configure environment variables:
   - Edit `.env` file in the root directory
   - Update `MONGODB_URI` with your MongoDB connection string
   - Update `JWT_SECRET` with a secure secret key

## Running the Application

### Seed Survey Questions (First Time Setup)
Before running the application for the first time, seed the database with 10 diverse survey questions:
```bash
npm run seed
```

This will populate the database with:
1. Customer service satisfaction rating
2. Social media platform preference
3. Product improvement suggestions (text)
4. Net Promoter Score (1-10 rating)
5. Communication method preference
6. Online shopping frequency
7. Mobile app feature preferences
8. General feedback (text)
9. Product quality rating
10. Primary reason for using service

### Development Mode (Both Frontend & Backend)
```bash
npm run dev
```

### Backend Only
```bash
npm run server
```

### Frontend Only
```bash
npm run client
```

### Production
```bash
npm start
```

## Default Credentials

### Admin Account
- Username: `admin`
- Password: `admin123`

### Test User Account
- Username: `user`
- Password: `user123`

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user

### Questions (Admin)
- GET `/api/questions` - Get all questions
- POST `/api/questions` - Create question
- PUT `/api/questions/:id` - Update question
- DELETE `/api/questions/:id` - Delete question
- GET `/api/questions/random` - Get 5 random questions

### Responses
- POST `/api/responses` - Submit survey response (one per user)
- GET `/api/responses/check-status` - Check if user has submitted
- GET `/api/responses` - Get all responses (Admin)
- GET `/api/responses/user/:userId` - Get user's responses

## Technology Stack

- **Frontend**: React, React Router, Axios, CSS3
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs

## Project Structure

```
online-survey-app/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/     # React components
│       ├── context/        # Context API for state management
│       ├── App.js
│       └── index.js
├── server/                 # Express backend
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   ├── config/            # Configuration files
│   └── server.js          # Entry point
├── .env                   # Environment variables
├── package.json
└── README.md
```

## License

ISC
