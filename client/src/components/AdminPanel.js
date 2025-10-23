import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminPanel = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editingId, setEditingId] = useState(null);
  
  const [formData, setFormData] = useState({
    questionText: '',
    questionType: 'text',
    options: ''
  });

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const response = await axios.get('/api/questions');
      setQuestions(response.data);
      setLoading(false);
    } catch (error) {
      setError('Failed to fetch questions');
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const data = {
        questionText: formData.questionText,
        questionType: formData.questionType,
        options: formData.questionType === 'multiple-choice' 
          ? formData.options.split(',').map(opt => opt.trim()).filter(opt => opt)
          : []
      };

      if (editingId) {
        await axios.put(`/api/questions/${editingId}`, data);
        setSuccess('Question updated successfully!');
        setEditingId(null);
      } else {
        await axios.post('/api/questions', data);
        setSuccess('Question created successfully!');
      }

      setFormData({ questionText: '', questionType: 'text', options: '' });
      fetchQuestions();
      
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (question) => {
    setEditingId(question._id);
    setFormData({
      questionText: question.questionText,
      questionType: question.questionType,
      options: question.options.join(', ')
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this question?')) {
      return;
    }

    try {
      await axios.delete(`/api/questions/${id}`);
      setSuccess('Question deleted successfully!');
      fetchQuestions();
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError('Failed to delete question');
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({ questionText: '', questionType: 'text', options: '' });
  };

  if (loading) {
    return <div className="loading">Loading questions...</div>;
  }

  return (
    <div className="container">
      <h1 style={{color: 'white', textAlign: 'center', marginBottom: '30px'}}>
        Admin Panel - Manage Questions
      </h1>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="question-form">
        <h2>{editingId ? 'Edit Question' : 'Add New Question'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Question Text *</label>
            <textarea
              name="questionText"
              className="form-control"
              value={formData.questionText}
              onChange={handleChange}
              required
              rows="3"
              placeholder="Enter your question here..."
            />
          </div>

          <div className="form-group">
            <label>Question Type *</label>
            <select
              name="questionType"
              className="form-control"
              value={formData.questionType}
              onChange={handleChange}
            >
              <option value="text">Text Answer</option>
              <option value="multiple-choice">Multiple Choice</option>
              <option value="rating">Rating (1-5)</option>
            </select>
          </div>

          {formData.questionType === 'multiple-choice' && (
            <div className="form-group">
              <label>Options (comma-separated) *</label>
              <input
                type="text"
                name="options"
                className="form-control"
                value={formData.options}
                onChange={handleChange}
                placeholder="e.g., Option 1, Option 2, Option 3"
                required
              />
              <small style={{color: '#666', marginTop: '5px', display: 'block'}}>
                Separate each option with a comma
              </small>
            </div>
          )}

          <div className="flex gap-10">
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update Question' : 'Add Question'}
            </button>
            {editingId && (
              <button type="button" onClick={cancelEdit} className="btn btn-secondary">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card">
        <h2>All Questions ({questions.length})</h2>
        
        {questions.length === 0 ? (
          <p style={{textAlign: 'center', padding: '40px', color: '#666'}}>
            No questions yet. Add your first question above!
          </p>
        ) : (
          <div>
            {questions.map((question, index) => (
              <div key={question._id} className="question-item">
                <div className="question-header">
                  <div style={{flex: 1}}>
                    <div className="question-text">
                      {index + 1}. {question.questionText}
                    </div>
                    <div className="question-meta">
                      <span style={{marginRight: '15px'}}>
                        <strong>Type:</strong> {question.questionType}
                      </span>
                      {question.options && question.options.length > 0 && (
                        <span>
                          <strong>Options:</strong> {question.options.join(', ')}
                        </span>
                      )}
                    </div>
                    <div className="question-meta">
                      <strong>Created by:</strong> {question.createdBy?.username || 'Unknown'}
                    </div>
                  </div>
                  <div className="question-actions">
                    <button 
                      onClick={() => handleEdit(question)}
                      className="btn btn-primary"
                      style={{padding: '8px 16px'}}
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(question._id)}
                      className="btn btn-danger"
                      style={{padding: '8px 16px'}}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
