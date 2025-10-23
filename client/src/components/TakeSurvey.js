import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const TakeSurvey = () => {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [alreadySubmitted, setAlreadySubmitted] = useState(false);
  const [submissionDate, setSubmissionDate] = useState(null);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    checkSubmissionStatus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const checkSubmissionStatus = async () => {
    try {
      const response = await axios.get('/api/responses/check-status');
      
      if (response.data.hasSubmitted) {
        setAlreadySubmitted(true);
        setSubmissionDate(response.data.submittedAt);
        setLoading(false);
      } else {
        fetchRandomQuestions();
      }
    } catch (error) {
      console.error('Error checking submission status:', error);
      fetchRandomQuestions();
    }
  };

  const fetchRandomQuestions = async () => {
    try {
      const response = await axios.get('/api/questions/random');
      setQuestions(response.data);
      
      // Initialize answers object
      const initialAnswers = {};
      response.data.forEach(q => {
        initialAnswers[q._id] = '';
      });
      setAnswers(initialAnswers);
      
      setLoading(false);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to fetch questions');
      setLoading(false);
    }
  };

  const handleAnswerChange = (questionId, value) => {
    setAnswers({
      ...answers,
      [questionId]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Validate all questions are answered
    const unanswered = questions.filter(q => !answers[q._id] || answers[q._id].trim() === '');
    if (unanswered.length > 0) {
      setError('Please answer all questions before submitting');
      return;
    }

    setSubmitting(true);

    try {
      const formattedAnswers = questions.map(q => ({
        question: q._id,
        questionText: q.questionText,
        answer: answers[q._id]
      }));

      await axios.post('/api/responses', { answers: formattedAnswers });
      setSubmitted(true);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to submit survey');
      setSubmitting(false);
    }
  };


  if (loading) {
    return <div className="loading">Loading survey questions...</div>;
  }

  if (alreadySubmitted) {
    return (
      <div className="survey-container">
        <div className="success-message">
          <div className="success-icon">✅</div>
          <h2>Survey Already Submitted</h2>
          <p>Thank you, {user?.username}!</p>
          <p>You have already completed this survey.</p>
          <p style={{color: '#666', fontSize: '14px', marginTop: '10px'}}>
            Submitted on: {new Date(submissionDate).toLocaleString()}
          </p>
          <p style={{color: '#888', fontSize: '14px', marginTop: '20px'}}>
            Each user can only submit the survey once.
          </p>
          <button onClick={() => window.location.href = '/dashboard'} className="btn btn-primary" style={{marginTop: '20px'}}>
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="survey-container">
        <div className="success-message">
          <div className="success-icon">✅</div>
          <h2>Survey Submitted Successfully!</h2>
          <p>Thank you for completing the survey, {user?.username}!</p>
          <p>Your responses have been recorded.</p>
          <button onClick={() => window.location.href = '/dashboard'} className="btn btn-primary" style={{marginTop: '20px'}}>
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (error && questions.length === 0) {
    return (
      <div className="survey-container">
        <div className="empty-state">
          <h2>No Questions Available</h2>
          <p>{error}</p>
          <p>Please contact the administrator to add questions to the survey pool.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="survey-container">
      <div className="card">
        <h1 style={{textAlign: 'center', marginBottom: '10px'}}>Take Survey</h1>
        <p style={{textAlign: 'center', color: '#666', marginBottom: '30px'}}>
          Please answer all {questions.length} questions below
        </p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          {questions.map((question, index) => (
            <div key={question._id} className="survey-question">
              <h3>
                <span className="question-number">Question {index + 1}</span>
                {question.questionText}
              </h3>

              {question.questionType === 'text' && (
                <textarea
                  className="form-control"
                  rows="4"
                  value={answers[question._id] || ''}
                  onChange={(e) => handleAnswerChange(question._id, e.target.value)}
                  placeholder="Type your answer here..."
                  required
                />
              )}

              {question.questionType === 'multiple-choice' && (
                <div className="option-group">
                  {question.options.map((option, optIndex) => (
                    <label key={optIndex} className="option-label">
                      <input
                        type="radio"
                        name={`question-${question._id}`}
                        value={option}
                        checked={answers[question._id] === option}
                        onChange={(e) => handleAnswerChange(question._id, e.target.value)}
                        required
                      />
                      {option}
                    </label>
                  ))}
                </div>
              )}

              {question.questionType === 'rating' && (
                <div className="option-group">
                  {(question.options && question.options.length > 0 ? question.options : ['1', '2', '3', '4', '5']).map((rating) => (
                    <label key={rating} className="option-label">
                      <input
                        type="radio"
                        name={`question-${question._id}`}
                        value={rating}
                        checked={answers[question._id] === String(rating)}
                        onChange={(e) => handleAnswerChange(question._id, e.target.value)}
                        required
                      />
                      {rating} {'⭐'.repeat(Math.min(parseInt(rating), 5))}
                    </label>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div style={{textAlign: 'center', marginTop: '30px'}}>
            <button 
              type="submit" 
              className="btn btn-success" 
              disabled={submitting}
              style={{padding: '15px 40px', fontSize: '18px'}}
            >
              {submitting ? 'Submitting...' : 'Submit Survey'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TakeSurvey;
