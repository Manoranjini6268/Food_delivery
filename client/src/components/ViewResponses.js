import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ViewResponses = () => {
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchResponses();
  }, []);

  const fetchResponses = async () => {
    try {
      const response = await axios.get('/api/responses');
      setResponses(response.data);
      setLoading(false);
    } catch (error) {
      setError('Failed to fetch responses');
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  if (loading) {
    return <div className="loading">Loading responses...</div>;
  }

  return (
    <div className="container">
      <h1 style={{color: 'white', textAlign: 'center', marginBottom: '30px'}}>
        All Survey Responses
      </h1>

      {error && <div className="alert alert-error">{error}</div>}

      {responses.length === 0 ? (
        <div className="card">
          <p style={{textAlign: 'center', padding: '40px', color: '#666', fontSize: '18px'}}>
            No responses submitted yet.
          </p>
        </div>
      ) : (
        <>
          <div className="card" style={{marginBottom: '20px'}}>
            <h3>Summary</h3>
            <p><strong>Total Responses:</strong> {responses.length}</p>
            <p><strong>Unique Users:</strong> {new Set(responses.map(r => r.user?._id)).size}</p>
          </div>

          {responses.map((response, index) => (
            <div key={response._id} className="response-item">
              <div className="response-header">
                <h3 style={{color: '#667eea', marginBottom: '10px'}}>
                  Response #{responses.length - index}
                </h3>
                <div style={{color: '#666', fontSize: '14px'}}>
                  <p><strong>User:</strong> {response.user?.username || 'Unknown'}</p>
                  <p><strong>Submitted:</strong> {formatDate(response.submittedAt)}</p>
                  <p><strong>Total Questions:</strong> {response.answers.length}</p>
                </div>
              </div>

              <div>
                <h4 style={{marginBottom: '15px', color: '#333'}}>Answers:</h4>
                {response.answers.map((answer, ansIndex) => (
                  <div key={ansIndex} className="response-answer">
                    <div className="response-question">
                      Q{ansIndex + 1}: {answer.questionText}
                    </div>
                    <div className="response-text">
                      A: {answer.answer}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
};

export default ViewResponses;
