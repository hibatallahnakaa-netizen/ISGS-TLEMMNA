
const API_URL = 'http://localhost:5000/api';

// Common function for API requests
async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    }
  });

  const data = response.status === 204
    ? null
    : await response.json();

  if (!response.ok) {
    throw new Error(data?.message || 'An error occurred.');
  }

  return data;
}

// ===============================
// Authentication
// ===============================

// Register a new user
export function register(userData) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData)
  });
}

// Login
export function login(userData) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(userData)
  });
}

// ===============================
// Activities CRUD
// ===============================

// Get all activities
export function getActivities() {
  return request('/activities');
}

// Get one activity by ID
export function getActivityById(id) {
  return request(`/activities/${id}`);
}

// Add a new activity
export function addActivity(activity) {
  return request('/activities', {
    method: 'POST',
    body: JSON.stringify(activity)
  });
}

// Update an existing activity
export function updateActivity(id, activity) {
  return request(`/activities/${id}`, {
    method: 'PUT',
    body: JSON.stringify(activity)
  });
}

// Delete an activity
export function deleteActivity(id) {
  return request(`/activities/${id}`, {
    method: 'DELETE'
  });
}
