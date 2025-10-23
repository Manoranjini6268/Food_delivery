# One Submission Per User Feature

## Overview
This feature ensures that each user can only submit the survey once. After submission, users cannot retake the survey, even after logging out and logging back in.

## Implementation Details

### Backend Changes

#### 1. New API Endpoint: Check Submission Status
**Route:** `GET /api/responses/check-status`
- Checks if the authenticated user has already submitted a response
- Returns submission status and date if submitted
- Used by frontend to determine if user can take survey

**Response Format:**
```json
{
  "hasSubmitted": true,
  "submittedAt": "2025-10-19T14:21:00.000Z",
  "response": { ... }
}
```

#### 2. Enhanced Submit Endpoint
**Route:** `POST /api/responses`
- Now checks for existing submission before allowing new submission
- Returns error if user has already submitted
- Prevents duplicate submissions at the database level

**Error Response:**
```json
{
  "message": "You have already submitted the survey",
  "hasSubmitted": true,
  "submittedAt": "2025-10-19T14:21:00.000Z"
}
```

### Frontend Changes

#### 1. Dashboard Component (`Dashboard.js`)
**New Features:**
- Checks submission status on component mount
- Displays different UI based on submission status
- Shows "Survey Completed" with submission date if already submitted
- Disables survey card and prevents navigation if submitted

**Visual Indicators:**
- ✅ Checkmark for completed surveys
- Grayed out card with reduced opacity
- "Already Submitted" disabled button
- Submission date display

#### 2. TakeSurvey Component (`TakeSurvey.js`)
**New Features:**
- Checks submission status before loading questions
- Shows "Already Submitted" screen if user has submitted
- Displays submission date and informative message
- Removes "Take Another Survey" button (replaced with "Back to Dashboard")
- Prevents any survey interaction after submission

**User Flow:**
1. Component loads → Check submission status
2. If submitted → Show "Already Submitted" screen
3. If not submitted → Load 5 random questions
4. After submission → Show success message
5. Return to dashboard → Survey card now disabled

## User Experience

### Before Submission
1. User logs in
2. Dashboard shows "Take Survey" card (enabled)
3. User clicks and sees 5 random questions
4. User answers and submits

### After Submission
1. Success message appears
2. User returns to dashboard
3. Dashboard shows "Survey Completed" status
4. Survey card is disabled and grayed out
5. Submission date is displayed

### After Logout/Login
1. User logs out and logs back in
2. Dashboard still shows "Survey Completed"
3. Attempting to access `/take-survey` shows "Already Submitted"
4. No way to retake the survey

## Database Schema

The Response model already supports this feature:
```javascript
{
  user: ObjectId (ref: 'User'),  // Links response to user
  answers: [...],
  submittedAt: Date
}
```

The `user` field ensures one-to-one mapping between users and responses.

## Security Considerations

1. **Authentication Required:** All endpoints require valid JWT token
2. **User Verification:** Backend verifies user ID from JWT token
3. **Database Lookup:** Checks database for existing submission
4. **No Client-Side Bypass:** Even if user manipulates frontend, backend prevents duplicate submissions

## Testing

### Test Case 1: First Time User
1. Login as new user
2. Dashboard shows "Take Survey" (enabled)
3. Take survey and submit
4. Dashboard updates to "Survey Completed"

### Test Case 2: Returning User
1. Login as user who already submitted
2. Dashboard shows "Survey Completed" (disabled)
3. Cannot access survey form
4. Shows submission date

### Test Case 3: Direct URL Access
1. User who already submitted tries to access `/take-survey` directly
2. Shows "Already Submitted" screen
3. Cannot see or submit questions

### Test Case 4: Logout/Login
1. User submits survey
2. Logs out
3. Logs back in
4. Still shows as submitted
5. Cannot retake survey

## Benefits

1. **Data Integrity:** Prevents duplicate responses from same user
2. **Fair Participation:** Ensures each user gets one vote/response
3. **Clear Status:** Users always know if they've submitted
4. **Persistent State:** Status maintained across sessions
5. **Admin Control:** Admins can still view all responses

## Future Enhancements (Optional)

1. **Reset Functionality:** Admin ability to reset a user's submission
2. **Time-Based Resets:** Allow resubmission after certain time period
3. **Multiple Surveys:** Support for different survey campaigns
4. **Submission History:** Show users their previous answers
5. **Edit Responses:** Allow users to edit within time window

## Files Modified

### Backend
- `server/routes/responses.js` - Added check-status endpoint and duplicate prevention

### Frontend
- `client/src/components/Dashboard.js` - Added submission status display
- `client/src/components/TakeSurvey.js` - Added submission check and prevention

### Documentation
- `README.md` - Updated features and API documentation
- `TEST_GUIDE.md` - Added testing instructions for one-submission feature
- `ONE_SUBMISSION_FEATURE.md` - This comprehensive documentation

## API Summary

| Endpoint | Method | Auth | Purpose |
|----------|--------|------|---------|
| `/api/responses/check-status` | GET | Required | Check if user has submitted |
| `/api/responses` | POST | Required | Submit survey (once per user) |
| `/api/responses` | GET | Admin | View all responses |
| `/api/responses/user/:userId` | GET | Required | View user's response |
