
import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import ActivityForm from '../components/ActivityForm';
import { getActivityById, updateActivity } from '../api';
import '../styles/activities.css';

function EditActivity() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load the selected activity
  useEffect(() => {
    async function loadActivity() {
      setLoading(true);
      setError('');
      setActivity(null);

      try {
        const data = await getActivityById(id);
        setActivity(data);
      } catch (err) {
        setError(err.message || 'Unable to load activity.');
      } finally {
        setLoading(false);
      }
    }

    loadActivity();
  }, [id]);

  // Update the activity
  const handleUpdate = async (formData) => {
    await updateActivity(id, formData);

    // Redirect after successful update
    navigate('/list');
  };

  return (
    <div className="container mt-4 tlemmna-page">

      <div className="row justify-content-center">

        <div className="col-12 col-md-8 col-lg-6">

          <h1 className="mb-3">
            Edit Activity
          </h1>

          <p className="text-muted">
            Update your activity information.
          </p>

          {loading && (
            <p>Loading activity...</p>
          )}

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          {!loading && !error && !activity && (
            <div className="alert alert-warning">
              Activity not found.
            </div>
          )}

          {!loading && !error && activity && (
            <ActivityForm
              key={id}
              initial={activity}
              onSubmit={handleUpdate}
              submitLabel="Save Changes"
            />
          )}

          <Link
            to="/list"
            className="btn btn-outline-secondary mt-3"
          >
            Back to Activities
          </Link>

        </div>

      </div>

    </div>
  );
}

export default EditActivity;
