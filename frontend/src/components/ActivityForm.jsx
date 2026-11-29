
import { useState } from 'react';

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

  // Update form fields
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(previousData => ({
      ...previousData,
      [name]: value
    }));
  };

  // Submit the form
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
    <div className="card shadow-sm">
      <div className="card-body p-4">

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label htmlFor="title" className="form-label">
              Activity title *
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

          <div className="mb-3">
            <label htmlFor="description" className="form-label">
              Description
            </label>

            <textarea
              id="description"
              name="description"
              className="form-control"
              placeholder="Describe your activity"
              rows={4}
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="activity_date" className="form-label">
              Date and time *
            </label>

            <input
              type="datetime-local"
              id="activity_date"
              name="activity_date"
              className="form-control"
              value={formData.activity_date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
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
    </div>
  );
}

export default ActivityForm;
