# Testing Guide - Survey Application

## Testing the Random Question Feature

### Step 1: Verify Questions are Seeded
1. Run the seed command:
   ```bash
   npm run seed
   ```
2. You should see output confirming 10 questions were added

### Step 2: Start the Application
```bash
npm run dev
```

### Step 3: Test as User
1. Open browser to `http://localhost:3000`
2. Login with user credentials:
   - Username: `user`
   - Password: `user123`
3. Dashboard should show "Take Survey" card as available
4. Click "Take Survey" from the dashboard
5. Verify that 5 random questions are displayed
6. Answer all questions and submit
7. Verify success message appears
8. Click "Back to Dashboard"
9. **Verify dashboard now shows "Survey Completed" with submission date**
10. Try clicking on the survey card - it should be disabled
11. **Logout and login again**
12. **Verify the survey still shows as completed** (one submission per user enforced)

### Step 4: Test as Admin
1. Logout and login with admin credentials:
   - Username: `admin`
   - Password: `admin123`
2. Navigate to "Manage Questions"
3. Verify all 10 questions are visible
4. Try adding a new question
5. Navigate to "View Responses"
6. Verify you can see the submitted survey responses

## Expected Behavior

### One Submission Per User
- **Each user can only submit the survey once**
- After submission, the dashboard shows "Survey Completed" status
- The "Take Survey" button becomes disabled
- Attempting to access `/take-survey` shows "Already Submitted" message
- **Submission status persists across logout/login sessions**
- Admins can still view all responses

### Random Question Selection
- Users always get exactly 5 questions per survey
- Questions are randomly selected from the pool of 10
- All question types (multiple-choice, text, rating) work correctly

### Question Types
1. **Multiple Choice**: Radio buttons for each option
2. **Text**: Text area for free-form responses
3. **Rating**: Radio buttons with star indicators
   - 1-5 scale shows 1-5 stars
   - 1-10 scale shows numbers with stars (max 5 stars displayed)

### Validation
- All questions must be answered before submission
- Error message appears if any question is unanswered
- Success message appears after successful submission

## API Testing (Optional)

### Test Random Questions Endpoint
```bash
# First, login to get a token
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"user","password":"user123"}'

# Use the token to get random questions
curl -X GET http://localhost:5000/api/questions/random \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Test Get All Questions (Admin)
```bash
# Login as admin
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'

# Get all questions
curl -X GET http://localhost:5000/api/questions \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN_HERE"
```

## Troubleshooting

### No Questions Available
- Run `npm run seed` to populate the database
- Check MongoDB connection in `.env` file

### Questions Not Random
- This is expected behavior - MongoDB's `$sample` aggregation is used
- With only 10 questions, you may see repeated questions across surveys
- Add more questions through the admin panel to increase variety

### Server Not Starting
- Ensure MongoDB is running
- Check `.env` file has correct `MONGODB_URI`
- Verify port 5000 is not in use

### Client Not Loading
- Ensure React dev server is running on port 3000
- Check browser console for errors
- Clear browser cache and reload
