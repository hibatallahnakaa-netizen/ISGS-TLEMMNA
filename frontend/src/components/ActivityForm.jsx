
import { useState } from 'react';

function getCurrentDateTime() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;

  return new Date(now.getTime() - offset)
    .toISOString()
    .slice(0, 16);
}

function ActivityForm({
  initial = {},
  onSubmit,
  submitLabel = 'Save Activity'
}) {
  const [formData, setFormData] = useState({
    title: initial.title || '',
    description: initial.description || '',
    activity_date: initial.activity_date
      ? initial.activity_date.replace(' ', 'T').slice(0, 16)
      : '',
    location: initial.location || ''
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const minDateTime = getCurrentDateTime();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(previousData => ({
      ...previousData,
      [name]: value
    }));

    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (
      !formData.title.trim() ||
      !formData.activity_date ||
      !formData.location.trim()
    ) {
      setError('Please fill in all required fields.');
      return;
    }

    if (formData.activity_date < getCurrentDateTime()) {
      setError('You cannot select a date or time in the past.');
      return;
    }

    try {
      setLoading(true);
      await onSubmit(formData);
    } catch (err) {
      setError(err.message || 'Unable to save activity.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="activity-form">
      <form onSubmit={handleSubmit}>

        <div className="mb-4">
          <label htmlFor="title" className="form-label">
            Activity Title *
          </label>

          <input
            type="text"
            id="title"
            name="title"
            className="form-control"
            placeholder="Enter activity title"
            value={formData.title}
            onChange={handleChange}
            maxLength={150}
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="description" className="form-label">
            Description
          </label>

          <textarea
            id="description"
            name="description"
            className="form-control"
            placeholder="Describe your activity..."
            rows={4}
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className="mb-4">
          <label htmlFor="activity_date" className="form-label">
            Date and Time *
          </label>

          <input
            type="datetime-local"
            id="activity_date"
            name="activity_date"
            className="form-control"
            value={formData.activity_date}
            min={minDateTime}
            onChange={handleChange}
            required
          />

          <small className="text-muted">
            Select today or a future date and time.
          </small>
        </div>

        <div className="mb-4">
          <label htmlFor="location" className="form-label">
            Location *
          </label>

          <input
            type="text"
            id="location"
            name="location"
            className="form-control"
            placeholder="Enter activity location"
            value={formData.location}
            onChange={handleChange}
            maxLength={150}
            required
          />
        </div>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={loading}
        >
          {loading ? 'Saving...' : submitLabel}
        </button>

      </form>
    </div>
  );
}

export default ActivityForm;
