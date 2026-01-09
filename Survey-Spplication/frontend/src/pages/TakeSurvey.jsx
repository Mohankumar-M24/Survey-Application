import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function TakeSurvey() {
  const { id } = useParams(); 
  const [survey, setSurvey] = useState(null);
  const [answers, setAnswers] = useState({}); 

  useEffect(() => {
    const fetchSurvey = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/surveys/${id}`);
        setSurvey(res.data);
      } catch (error) {
        console.error('Error loading survey', error);
      }
    };
    fetchSurvey();
  }, [id]);

  const handleOptionChange = (questionId, option) => {
    setAnswers({
      ...answers,
      [questionId]: option
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    console.log("User Answers:", answers);
    alert("Thank you! Your answers have been recorded (Check Console).");
  };

  if (!survey) return <h2>Loading Survey...</h2>;

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
      <h1>{survey.title}</h1>
      <p>{survey.description}</p>
      <hr />

      <form onSubmit={handleSubmit}>
        {survey.questions.map((q) => (
          <div key={q._id} style={{ marginBottom: '20px', padding: '15px', border: '1px solid #eee' }}>
            <h3>{q.questionText}</h3>
            
            {q.options.map((option, index) => (
              <div key={index} style={{ marginBottom: '5px' }}>
                <label style={{ cursor: 'pointer' }}>
                  <input 
                    type="radio" 
                    name={q._id}
                    value={option}
                    onChange={() => handleOptionChange(q._id, option)}
                    style={{ marginRight: '10px' }}
                  />
                  {option}
                </label>
              </div>
            ))}
          </div>
        ))}

        <button 
          type="submit" 
          style={{ padding: '10px 20px', backgroundColor: 'green', color: 'white', border: 'none', fontSize: '16px', cursor: 'pointer' }}
        >
          Submit Answers
        </button>
      </form>
    </div>
  );
}

export default TakeSurvey;