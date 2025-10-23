const express = require('express');
const router = express.Router();
const Response = require('../models/Response');
const { verifyToken, isAdmin } = require('../middleware/auth');

// Check if user has already submitted
router.get('/check-status', verifyToken, async (req, res) => {
  try {
    const existingResponse = await Response.findOne({ user: req.user.userId });
    
    if (existingResponse) {
      return res.json({
        hasSubmitted: true,
        submittedAt: existingResponse.submittedAt,
        response: existingResponse
      });
    }
    
    res.json({ hasSubmitted: false });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Submit survey response
router.post('/', verifyToken, async (req, res) => {
  try {
    const { answers } = req.body;

    if (!answers || answers.length === 0) {
      return res.status(400).json({ message: 'Answers are required' });
    }

    // Check if user has already submitted
    const existingResponse = await Response.findOne({ user: req.user.userId });
    if (existingResponse) {
      return res.status(400).json({ 
        message: 'You have already submitted the survey',
        hasSubmitted: true,
        submittedAt: existingResponse.submittedAt
      });
    }

    const response = new Response({
      user: req.user.userId,
      answers
    });

    await response.save();
    
    const populatedResponse = await Response.findById(response._id)
      .populate('user', 'username')
      .populate('answers.question');
    
    res.status(201).json({
      message: 'Survey submitted successfully',
      response: populatedResponse
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all responses (Admin only)
router.get('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const responses = await Response.find()
      .populate('user', 'username')
      .populate('answers.question')
      .sort({ submittedAt: -1 });
    
    res.json(responses);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user's own responses
router.get('/user/:userId', verifyToken, async (req, res) => {
  try {
    // Users can only view their own responses, admins can view any
    if (req.user.userId !== req.params.userId && req.userRole !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const responses = await Response.find({ user: req.params.userId })
      .populate('answers.question')
      .sort({ submittedAt: -1 });
    
    res.json(responses);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single response
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const response = await Response.findById(req.params.id)
      .populate('user', 'username')
      .populate('answers.question');
    
    if (!response) {
      return res.status(404).json({ message: 'Response not found' });
    }
    
    // Users can only view their own responses, admins can view any
    if (response.user._id.toString() !== req.user.userId && req.userRole !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    res.json(response);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
