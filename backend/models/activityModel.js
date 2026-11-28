// models/activityModel.js — requêtes SQL CRUD sur la table activities
const db = require('../config/db');

// READ : toutes les activités (les plus proches en date d'abord)
const getAll = (callback) => {
  db.query('SELECT * FROM activities ORDER BY activity_date ASC', callback);
};

// READ : une activité par id
const getById = (id, callback) => {
  db.query('SELECT * FROM activities WHERE id = ?', [id], callback);
};

// CREATE
const create = (activity, callback) => {
  const { title, description, activity_date, location } = activity;
  db.query(
    'INSERT INTO activities (title, description, activity_date, location) VALUES (?, ?, ?, ?)',
    [title, description, activity_date, location],
    callback
  );
};

// UPDATE
const update = (id, activity, callback) => {
  const { title, description, activity_date, location } = activity;
  db.query(
    'UPDATE activities SET title = ?, description = ?, activity_date = ?, location = ? WHERE id = ?',
    [title, description, activity_date, location, id],
    callback
  );
};

// DELETE
const remove = (id, callback) => {
  db.query('DELETE FROM activities WHERE id = ?', [id], callback);
};

module.exports = { getAll, getById, create, update, remove };
