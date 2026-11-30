
import { useNavigate, Link } from 'react-router-dom';
import ActivityForm from '../components/ActivityForm';

const API_URL = 'http://localhost:5000/api/activities';

function AddActivity() {
  const navigate = useNavigate();

  const handleAdd = async (formData) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Could not add activity.');
    }

    navigate(`/activities/${data.id}`);
  };

  return (
    <div className="page-container">

      <div style={{ marginBottom: '1cm' }}>
        <Link to="/list" className="btn btn-light">
          ← BACK TO ACTIVITIES
        </Link>
      </div>

      <span className="eyebrow">
        MAKE SOMETHING HAPPEN
      </span>

      <h1 className="section-title">
        NEW ACTIVITY ✳
      </h1>

      <p className="section-description">
        Got an idea? Add an activity to the ISGS community.
      </p>

      <ActivityForm
        onSubmit={handleAdd}
        submitLabel="CREATE ACTIVITY ↗"
      />

    </div>
  );
}

export default AddActivity;
