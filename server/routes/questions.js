const express = require('express');
const router = express.Router();
const Question = require('../models/Question');
const { verifyToken, isAdmin } = require('../middleware/auth');

// Get all questions (Admin only)
router.get('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const questions = await Question.find()
      .populate('createdBy', 'username')
      .sort({ createdAt: -1 });
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get 5 random questions (Authenticated users)
router.get('/random', verifyToken, async (req, res) => {
  try {
    const count = await Question.countDocuments();
    
    if (count === 0) {
      return res.status(404).json({ message: 'No questions available' });
    }
    
    // Get random questions (up to 5)
    const limit = Math.min(5, count);
    const questions = await Question.aggregate([
      { $sample: { size: limit } }
    ]);
    
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single question (Admin only)
router.get('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const question = await Question.findById(req.params.id)
      .populate('createdBy', 'username');
    
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }
    
    res.json(question);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create question (Admin only)
router.post('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const { questionText, questionType, options } = req.body;

    if (!questionText) {
      return res.status(400).json({ message: 'Question text is required' });
    }

    const question = new Question({
      questionText,
      questionType: questionType || 'text',
      options: options || [],
      createdBy: req.user.userId
    });

    await question.save();
    
    const populatedQuestion = await Question.findById(question._id)
      .populate('createdBy', 'username');
    
    res.status(201).json({
      message: 'Question created successfully',
      question: populatedQuestion
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update question (Admin only)
router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { questionText, questionType, options } = req.body;

    const question = await Question.findById(req.params.id);
    
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    question.questionText = questionText || question.questionText;
    question.questionType = questionType || question.questionType;
    question.options = options !== undefined ? options : question.options;
    question.updatedAt = Date.now();

    await question.save();
    
    const updatedQuestion = await Question.findById(question._id)
      .populate('createdBy', 'username');
    
    res.json({
      message: 'Question updated successfully',
      question: updatedQuestion
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete question (Admin only)
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);
    
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    await Question.findByIdAndDelete(req.params.id);
    
    res.json({ message: 'Question deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
