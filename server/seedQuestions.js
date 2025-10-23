const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Question = require('./models/Question');
const User = require('./models/User');

// Load environment variables
dotenv.config();

// 10 diverse survey questions
const surveyQuestions = [
  {
    questionText: 'How satisfied are you with our customer service?',
    questionType: 'rating',
    options: ['1', '2', '3', '4', '5']
  },
  {
    questionText: 'Which social media platform do you use most frequently?',
    questionType: 'multiple-choice',
    options: ['Facebook', 'Instagram', 'Twitter', 'LinkedIn', 'TikTok', 'Other']
  },
  {
    questionText: 'What improvements would you like to see in our product?',
    questionType: 'text',
    options: []
  },
  {
    questionText: 'How likely are you to recommend our service to a friend?',
    questionType: 'rating',
    options: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']
  },
  {
    questionText: 'What is your preferred method of communication?',
    questionType: 'multiple-choice',
    options: ['Email', 'Phone Call', 'Text Message', 'Video Call', 'In-Person']
  },
  {
    questionText: 'How often do you shop online?',
    questionType: 'multiple-choice',
    options: ['Daily', 'Weekly', 'Monthly', 'Rarely', 'Never']
  },
  {
    questionText: 'What features do you value most in a mobile app?',
    questionType: 'multiple-choice',
    options: ['User-friendly interface', 'Fast performance', 'Security', 'Customization', 'Offline access']
  },
  {
    questionText: 'Please share your feedback about your recent experience with us.',
    questionType: 'text',
    options: []
  },
  {
    questionText: 'How would you rate the quality of our products?',
    questionType: 'rating',
    options: ['1', '2', '3', '4', '5']
  },
  {
    questionText: 'What is your primary reason for using our service?',
    questionType: 'multiple-choice',
    options: ['Price', 'Quality', 'Convenience', 'Brand reputation', 'Customer support', 'Other']
  }
];

async function seedQuestions() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Find admin user to assign as creator
    const admin = await User.findOne({ role: 'admin' });
    if (!admin) {
      console.error('❌ Admin user not found. Please run the server first to create default users.');
      process.exit(1);
    }

    // Clear existing questions (optional - comment out if you want to keep existing questions)
    await Question.deleteMany({});
    console.log('🗑️  Cleared existing questions');

    // Add createdBy field to each question
    const questionsWithCreator = surveyQuestions.map(q => ({
      ...q,
      createdBy: admin._id
    }));

    // Insert questions
    const insertedQuestions = await Question.insertMany(questionsWithCreator);
    console.log(`✅ Successfully seeded ${insertedQuestions.length} questions`);

    // Display the questions
    console.log('\n📋 Survey Questions:');
    insertedQuestions.forEach((q, index) => {
      console.log(`${index + 1}. ${q.questionText} (${q.questionType})`);
    });

    console.log('\n✨ Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding questions:', error);
    process.exit(1);
  }
}

seedQuestions();
