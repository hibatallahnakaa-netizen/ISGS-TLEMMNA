
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Detail from '../components/Detail';
import { getActivities, deleteActivity } from '../api';
import '../styles/activities.css';

function ListActivities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load activities from the backend
  useEffect(() => {
    async function loadActivities() {
      try {
        const data = await getActivities();
        setActivities(data);
      } catch (err) {
        setError(err.message || 'Unable to load activities.');
      } finally {
        setLoading(false);
      }
    }

    loadActivities();
  }, []);

  // Delete an activity
  const handleDelete = async (id) => {
    try {
      setError('');

      await deleteActivity(id);

      setActivities(previousActivities =>
        previousActivities.filter(activity => activity.id !== id)
      );

    } catch (err) {
      setError(err.message || 'Unable to delete activity.');
    }
  };

  return (
    <div className="container mt-4 tlemmna-page">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Activities</h1>

        <Link to="/add" className="btn btn-primary">
          + Add Activity
        </Link>
      </div>

      <p className="text-muted">
        Discover activities and connect with the ISGS community.
      </p>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {loading && (
        <p>Loading activities...</p>
      )}

      {!loading && !error && activities.length === 0 && (
        <div className="alert alert-info">
          No activities available.
        </div>
      )}

      <div className="row g-3">

        {activities.map(activity => (
          <div
            className="col-12 col-md-6 col-lg-4"
            key={activity.id}
          >
            <Detail
              {...activity}
              onDelete={handleDelete}
            />
          </div>
        ))}

      </div>

    </div>
  );
}

export default ListActivities;
