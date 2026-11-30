
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Detail({
  id,
  title,
  description,
  activity_date,
  location,
  onDelete
}) {
  const [isDetailsVisible, changeState] = useState(false);

  const navigate = useNavigate();

  // Show or hide activity details
  const toggleDetails = () => {
    changeState(previousState => !previousState);
  };

  // Redirect to the edit page
  const handleEdit = () => {
    navigate('/activities/edit/' + id);
  };

  // Confirm activity deletion
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this activity?')) {
      onDelete(id);
    }
  };

  return (
    <div className="card activity-card shadow-sm mb-3 h-100">
      <div className="card-body">

        <h5 className="card-title text-primary">
          {title}
        </h5>

        <p className="card-text">
          <strong>Date:</strong>{' '}
          {activity_date
            ? new Date(activity_date).toLocaleString('en-GB')
            : 'Not specified'}
        </p>

        <p className="card-text">
          <strong>Location:</strong> {location}
        </p>

        {isDetailsVisible && (
          <div className="mt-3">
            <strong>Description:</strong>
            <p>{description}</p>
          </div>
        )}

        <button
          type="button"
          className="btn btn-outline-primary mb-3"
          onClick={toggleDetails}
        >
          {isDetailsVisible ? 'Hide details' : 'Show details'}
        </button>

        <div className="d-flex gap-2">

          <button
            type="button"
            className="btn btn-warning"
            onClick={handleEdit}
          >
            Edit
          </button>

          <button
            type="button"
            className="btn btn-danger"
            onClick={handleDelete}
          >
            Delete
          </button>

        </div>
      </div>
    </div>
  );
}

export default Detail;
