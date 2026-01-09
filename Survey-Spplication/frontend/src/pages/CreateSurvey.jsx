import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function CreateSurvey() {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  
  const [questions, setQuestions] = useState([
    { questionText: '', type: 'multiple-choice', options: ['Yes', 'No'] }
  ]);

  
  const addQuestion = () => {
    setQuestions([...questions, { questionText: '', type: 'multiple-choice', options: [''] }]);
  };

  
  const handleQuestionChange = (index, value) => {
    const newQuestions = [...questions];
    newQuestions[index].questionText = value;
    setQuestions(newQuestions);
  };

  const handleOptionChange = (qIndex, oIndex, value) => {
    const newQuestions = [...questions];
    newQuestions[qIndex].options[oIndex] = value;
    setQuestions(newQuestions);
  };

  // Function to add an option to a specific question
  const addOption = (qIndex) => {
    const newQuestions = [...questions];
    newQuestions[qIndex].options.push('');
    setQuestions(newQuestions);
  };

  // SUBMIT FORM
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      
      await axios.post('http://localhost:5000/api/surveys/create', 
        { title, description, questions }, 
        { headers: { Authorization: `Bearer ${token}` } } 
      );
      
      alert('Survey Created!');
      navigate('/'); 
    } catch (error) {
      alert('Failed to create survey');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
      <h2>Create New Survey</h2>
      <form onSubmit={handleSubmit}>
        
   
        <div style={{ marginBottom: '20px' }}>
          <label>Title:</label>
          <input 
            type="text" value={title} onChange={(e) => setTitle(e.target.value)} 
            required style={{ width: '100%', padding: '8px' }} 
          />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label>Description:</label>
          <input 
            type="text" value={description} onChange={(e) => setDescription(e.target.value)} 
            style={{ width: '100%', padding: '8px' }} 
          />
        </div>

        <h3>Questions</h3>
        {questions.map((q, qIndex) => (
          <div key={qIndex} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '15px' }}>
            
            <input 
              placeholder="Type Question Here..." 
              value={q.questionText}
              onChange={(e) => handleQuestionChange(qIndex, e.target.value)}
              required
              style={{ width: '90%', padding: '8px', marginBottom: '10px' }}
            />
            
          
            <div style={{ marginLeft: '20px' }}>
              <p style={{ margin: '5px 0' }}>Options:</p>
              {q.options.map((option, oIndex) => (
                <div key={oIndex} style={{ marginBottom: '5px' }}>
                  <input 
                    placeholder={`Option ${oIndex + 1}`}
                    value={option}
                    onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)}
                    style={{ padding: '5px' }}
                  />
                </div>
              ))}
              <button type="button" onClick={() => addOption(qIndex)} style={{ fontSize: '12px' }}>
                + Add Option
              </button>
            </div>
          </div>
        ))}

        <button type="button" onClick={addQuestion} style={{ display: 'block', marginBottom: '20px' }}>
          + Add Another Question
        </button>

        <button type="submit" style={{ padding: '10px 20px', backgroundColor: 'green', color: 'white', border: 'none' }}>
          Publish Survey
        </button>
      </form>
    </div>
  );
}

export default CreateSurvey;