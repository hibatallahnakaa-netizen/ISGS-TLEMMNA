
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api/activities';

function ActivityDetails() {
  const { id } = useParams();

  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`${API_URL}/${id}`)
      .then(async (response) => {
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Activity not found');
        }

        return data;
      })
      .then((data) => setActivity(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="loading-state">LOADING ACTIVITY...</div>;
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <h2>OOPS!</h2>
          <p>{error}</p>
          <Link to="/list" className="btn btn-purple">
            BACK TO ACTIVITIES
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <Link to="/list" className="btn btn-light">
        ← BACK TO ACTIVITIES
      </Link>

      <article className="detail-panel">
        <span className="eyebrow">ISGS COMMUNITY ACTIVITY</span>

        <h1>{activity.title}</h1>

        <div className="activity-meta">
          DATE:{' '}
          {activity.activity_date
            ? new Date(activity.activity_date).toLocaleString()
            : 'TO BE ANNOUNCED'}
        </div>

        <div className="activity-meta">
          LOCATION: {activity.location || 'TO BE ANNOUNCED'}
        </div>

        <div className="detail-description">
          {activity.description || 'No description available.'}
        </div>
      </article>
    </div>
  );
}

export default ActivityDetails;
