import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [surveys, setSurveys] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSurveys = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/surveys');
        setSurveys(res.data);
      } catch (error) {
        console.error('Error fetching surveys', error);
      }
    };
    fetchSurveys();
  }, []);

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
     
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2> Survey Dashboard</h2>
        <button 
          onClick={() => navigate('/create')}
          style={{ padding: '10px 20px', backgroundColor: 'blue', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          + Create New
        </button>
      </div>

      <div style={{ marginTop: '20px' }}>
        {surveys.length === 0 ? (
          <p>No surveys found. Create one!</p>
        ) : (
          surveys.map((survey) => (
            <div key={survey._id} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '10px', borderRadius: '5px' }}>
              <h3>{survey.title}</h3>
              <p>{survey.description}</p>
              
              <div style={{ marginTop: '10px' }}>
                <button 
                  onClick={() => navigate(`/survey/${survey._id}`)}
                  style={{ marginRight: '10px', padding: '5px 10px', cursor: 'pointer' }}
                >
                Take Survey
                </button>
                <button 
                  onClick={() => {
                
                     navigator.clipboard.writeText(`http://localhost:5173/survey/${survey._id}`);
                     alert('Link Copied!');
                  }}
                  style={{ padding: '5px 10px', cursor: 'pointer' }}
                >
                   Copy Link
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;