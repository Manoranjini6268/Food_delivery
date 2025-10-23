import React, { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { user, isAdmin } = useContext(AuthContext);
  const navigate = useNavigate();
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [submissionDate, setSubmissionDate] = useState(null);

  useEffect(() => {
    checkSubmissionStatus();
  }, []);

  const checkSubmissionStatus = async () => {
    try {
      const response = await axios.get('/api/responses/check-status');
      if (response.data.hasSubmitted) {
        setHasSubmitted(true);
        setSubmissionDate(response.data.submittedAt);
      }
    } catch (error) {
      console.error('Error checking submission status:', error);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome, {user?.username}! 👋</h1>
        <p>What would you like to do today?</p>
      </div>

      <div className="dashboard-cards">
        <div className="dashboard-card" onClick={() => !hasSubmitted && navigate('/take-survey')} style={{opacity: hasSubmitted ? 0.6 : 1, cursor: hasSubmitted ? 'not-allowed' : 'pointer'}}>
          <h3>📝 {hasSubmitted ? 'Survey Completed' : 'Take Survey'}</h3>
          {hasSubmitted ? (
            <>
              <p>✅ You have already submitted the survey.</p>
              <p style={{fontSize: '12px', color: '#666', marginTop: '5px'}}>
                Submitted: {new Date(submissionDate).toLocaleDateString()}
              </p>
              <button className="btn btn-secondary" disabled style={{cursor: 'not-allowed'}}>Already Submitted</button>
            </>
          ) : (
            <>
              <p>Answer 5 random questions from our survey pool and submit your responses.</p>
              <button className="btn btn-primary">Start Survey</button>
            </>
          )}
        </div>

        {isAdmin && (
          <>
            <div className="dashboard-card" onClick={() => navigate('/admin')}>
              <h3>⚙️ Manage Questions</h3>
              <p>Add, edit, or delete survey questions. Manage your question pool.</p>
              <button className="btn btn-primary">Go to Admin Panel</button>
            </div>

            <div className="dashboard-card" onClick={() => navigate('/admin/responses')}>
              <h3>📊 View Responses</h3>
              <p>View all submitted survey responses from users.</p>
              <button className="btn btn-primary">View All Responses</button>
            </div>
          </>
        )}
      </div>

      <div className="card" style={{marginTop: '40px'}}>
        <h3>Your Account Information</h3>
        <p><strong>Username:</strong> {user?.username}</p>
        <p><strong>Role:</strong> {user?.role === 'admin' ? 
          <span className="badge badge-admin">Admin</span> : 
          <span className="badge badge-user">User</span>
        }</p>
        <p><strong>User ID:</strong> {user?.id}</p>
      </div>
    </div>
  );
};

export default Dashboard;
