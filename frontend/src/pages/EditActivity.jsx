
import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import ActivityForm from '../components/ActivityForm';

const API_URL = 'http://localhost:5000/api/activities';

function EditActivity() {
  const { id } = useParams();
  const navigate = useNavigate();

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
      .then(setActivity)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleUpdate = async (formData) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Could not update activity.');
    }

    navigate(`/activities/${id}`);
  };

  if (loading) {
    return <div className="loading-state">LOADING ACTIVITY...</div>;
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="form-message">{error}</div>
        <Link to="/list" className="btn">BACK TO ACTIVITIES</Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <span className="eyebrow">MAKE AN UPDATE</span>
      <h1 className="section-title">EDIT ACTIVITY ✳</h1>

      <ActivityForm
        initialData={activity}
        onSubmit={handleUpdate}
        submitLabel="SAVE CHANGES ↗"
      />
    </div>
  );
}

export default EditActivity;
