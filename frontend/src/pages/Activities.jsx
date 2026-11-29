
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api/activities';

function Activities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loadActivities = () => {
    setLoading(true);
    setError('');

    fetch(API_URL)
      .then((response) => {
        if (!response.ok) throw new Error('Unable to load activities');
        return response.json();
      })
      .then(setActivities)
      .catch(() => setError('Could not load activities. Please try again.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadActivities();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this activity?'
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Could not delete activity.');
      }

      setActivities((current) =>
        current.filter((activity) => activity.id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="page-container">
      <span className="eyebrow">DISCOVER • CONNECT • PARTICIPATE</span>

      <h1 className="section-title">
        THE ACTIVITY
        <br />
        CLUB ✳
      </h1>

      <p className="section-description">
        Find out what's happening around the ISGS community.
        Your next experience starts here.
      </p>

      <div style={{ marginTop: 25 }}>
        <button
          className="btn btn-purple"
          onClick={() => navigate('/activities/add')}
        >
          + ADD ACTIVITY
        </button>
      </div>

      {loading && (
        <div className="loading-state">LOADING ACTIVITIES...</div>
      )}

      {error && <div className="form-message">{error}</div>}

      {!loading && !error && activities.length === 0 && (
        <div className="empty-state">
          <h2>NO ACTIVITIES YET!</h2>
          <p>Check back later for new community activities.</p>
        </div>
      )}

      {!loading && activities.length > 0 && (
        <div className="activity-grid">
          {activities.map((activity) => (
            <article className="activity-card" key={activity.id}>
              <span className="eyebrow">ACTIVITY #{activity.id}</span>

              <h3>{activity.title}</h3>

              <p>
                {activity.description || 'No description available.'}
              </p>

              <div className="activity-meta">
                <div>
                  DATE:{' '}
                  {activity.activity_date
                    ? new Date(activity.activity_date).toLocaleDateString()
                    : 'TBA'}
                </div>

                <div>LOCATION: {activity.location || 'TBA'}</div>
              </div>

              <Link
                className="btn btn-purple"
                to={`/activities/${activity.id}`}
              >
                VIEW DETAILS ↗
              </Link>

              <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                <button
                  className="btn btn-small btn-light"
                  onClick={() =>
                    navigate(`/activities/edit/${activity.id}`)
                  }
                >
                  EDIT
                </button>

                <button
                  className="btn btn-small btn-danger"
                  onClick={() => handleDelete(activity.id)}
                >
                  DELETE
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default Activities;
