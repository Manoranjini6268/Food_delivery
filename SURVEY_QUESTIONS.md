# Survey Questions Pool

This document lists all 10 survey questions that have been added to the database.

## Question Types

The survey includes three types of questions:
1. **Multiple Choice** - Users select one option from a list
2. **Text** - Users provide free-form text responses
3. **Rating** - Users rate on a numerical scale

## Complete Question List

### 1. Customer Service Satisfaction
- **Type:** Rating (1-5)
- **Question:** "How satisfied are you with our customer service?"
- **Options:** 1, 2, 3, 4, 5

### 2. Social Media Platform
- **Type:** Multiple Choice
- **Question:** "Which social media platform do you use most frequently?"
- **Options:** Facebook, Instagram, Twitter, LinkedIn, TikTok, Other

### 3. Product Improvements
- **Type:** Text
- **Question:** "What improvements would you like to see in our product?"
- **Options:** Free-form text response

### 4. Net Promoter Score
- **Type:** Rating (1-10)
- **Question:** "How likely are you to recommend our service to a friend?"
- **Options:** 1, 2, 3, 4, 5, 6, 7, 8, 9, 10

### 5. Communication Preference
- **Type:** Multiple Choice
- **Question:** "What is your preferred method of communication?"
- **Options:** Email, Phone Call, Text Message, Video Call, In-Person

### 6. Shopping Frequency
- **Type:** Multiple Choice
- **Question:** "How often do you shop online?"
- **Options:** Daily, Weekly, Monthly, Rarely, Never

### 7. Mobile App Features
- **Type:** Multiple Choice
- **Question:** "What features do you value most in a mobile app?"
- **Options:** User-friendly interface, Fast performance, Security, Customization, Offline access

### 8. General Feedback
- **Type:** Text
- **Question:** "Please share your feedback about your recent experience with us."
- **Options:** Free-form text response

### 9. Product Quality Rating
- **Type:** Rating (1-5)
- **Question:** "How would you rate the quality of our products?"
- **Options:** 1, 2, 3, 4, 5

### 10. Primary Usage Reason
- **Type:** Multiple Choice
- **Question:** "What is your primary reason for using our service?"
- **Options:** Price, Quality, Convenience, Brand reputation, Customer support, Other

## How It Works

### For Users
1. When a user takes a survey, the system randomly selects 5 questions from this pool of 10
2. Each time a user takes a new survey, they may get a different set of 5 questions
3. This ensures variety and prevents survey fatigue

### For Admins
- Admins can view all 10 questions in the admin panel
- Admins can add more questions to expand the pool
- Admins can edit or delete existing questions
- Admins can view all user responses

## Seeding the Database

To populate the database with these questions, run:
```bash
npm run seed
```

This command will:
- Clear any existing questions (optional)
- Insert all 10 questions into the database
- Assign the admin user as the creator of all questions
