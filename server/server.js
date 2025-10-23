const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Import routes
const authRoutes = require('./routes/auth');
const questionRoutes = require('./routes/questions');
const responseRoutes = require('./routes/responses');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ Connected to MongoDB');
  // Create default admin user
  createDefaultUsers();
})
.catch((err) => console.error('❌ MongoDB connection error:', err));

// Create default users
async function createDefaultUsers() {
  const User = require('./models/User');
  const bcrypt = require('bcryptjs');
  
  try {
    // Check if admin exists
    const adminExists = await User.findOne({ username: 'admin' });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await User.create({
        username: 'admin',
        password: hashedPassword,
        role: 'admin'
      });
      console.log('✅ Default admin user created (username: admin, password: admin123)');
    }
    
    // Check if test user exists
    const userExists = await User.findOne({ username: 'user' });
    if (!userExists) {
      const hashedPassword = await bcrypt.hash('user123', 10);
      await User.create({
        username: 'user',
        password: hashedPassword,
        role: 'user'
      });
      console.log('✅ Default test user created (username: user, password: user123)');
    }
  } catch (error) {
    console.error('Error creating default users:', error);
  }
}

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/responses', responseRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Online Survey API' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
