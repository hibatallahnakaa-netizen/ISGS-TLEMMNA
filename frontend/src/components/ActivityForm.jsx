
import { useState } from 'react';

function ActivityForm({ initialData, onSubmit, submitLabel }) {
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    description: initialData?.description || '',
    activity_date: initialData?.activity_date
      ? initialData.activity_date.slice(0, 16)
      : '',
    location: initialData?.location || ''
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setError('Activity title is required.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await onSubmit({
        ...formData,
        title: formData.title.trim()
      });
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="activity-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">ACTIVITY TITLE *</label>
        <input
          id="title"
          className="form-control"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          maxLength="150"
          placeholder="Give your activity a name..."
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">DESCRIPTION</label>
        <textarea
          id="description"
          className="form-control"
          name="description"
          rows="5"
          value={formData.description}
          onChange={handleChange}
          placeholder="Tell us about this activity..."
        />
      </div>

      <div className="form-group">
        <label htmlFor="activity_date">DATE & TIME</label>
        <input
          id="activity_date"
          className="form-control"
          type="datetime-local"
          name="activity_date"
          value={formData.activity_date}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="location">LOCATION</label>
        <input
          id="location"
          className="form-control"
          name="location"
          value={formData.location}
          onChange={handleChange}
          maxLength="150"
          placeholder="Where will it happen?"
        />
      </div>

      {error && <div className="form-message">{error}</div>}

      <button className="btn btn-purple" type="submit" disabled={loading}>
        {loading ? 'SAVING...' : submitLabel}
      </button>
    </form>
  );
}

export default ActivityForm;
