
import { useNavigate, Link } from 'react-router-dom';
import ActivityForm from '../components/ActivityForm';
import { addActivity } from '../api';
import '../styles/activities.css';

function AddActivity() {
  const navigate = useNavigate();

  // Add a new activity
  const handleAdd = async (formData) => {
    await addActivity(formData);

    // Redirect after successful creation
    navigate('/list');
  };

  return (
    <div className="container mt-4 tlemmna-page">

      <div className="row justify-content-center">

        <div className="col-12 col-md-8 col-lg-6">

          <h1 className="mb-3">
            Add a New Activity
          </h1>

          <p className="text-muted">
            Create a new moment with the ISGS community.
          </p>

          <ActivityForm
            onSubmit={handleAdd}
            submitLabel="Add Activity"
          />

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

export default AddActivity;
