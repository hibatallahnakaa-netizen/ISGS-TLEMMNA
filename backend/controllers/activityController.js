// controllers/activityController.js — logique CRUD des activités
const Activity = require('../models/activityModel');

// GET /api/activities
const getAllActivities = (req, res) => {
  Activity.getAll((err, results) => {
    if (err) return res.status(500).json({ message: 'Erreur serveur' });
    res.json(results);
  });
};

// GET /api/activities/:id
const getActivityById = (req, res) => {
  Activity.getById(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ message: 'Erreur serveur' });
    if (results.length === 0) {
      return res.status(404).json({ message: 'Activité introuvable' });
    }
    res.json(results[0]);
  });
};

// POST /api/activities
const createActivity = (req, res) => {
  if (!req.body.title) {
    return res.status(400).json({ message: 'Le titre est obligatoire' });
  }
  Activity.create(req.body, (err, result) => {
    if (err) return res.status(500).json({ message: 'Erreur serveur' });
    res.status(201).json({ message: 'Activité ajoutée', id: result.insertId });
  });
};

// PUT /api/activities/:id
const updateActivity = (req, res) => {
  if (!req.body.title) {
    return res.status(400).json({ message: 'Le titre est obligatoire' });
  }
  Activity.update(req.params.id, req.body, (err, result) => {
    if (err) return res.status(500).json({ message: 'Erreur serveur' });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Activité introuvable' });
    }
    res.json({ message: 'Activité modifiée' });
  });
};

// DELETE /api/activities/:id
const deleteActivity = (req, res) => {
  Activity.remove(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ message: 'Erreur serveur' });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Activité introuvable' });
    }
    res.json({ message: 'Activité supprimée' });
  });
};

module.exports = {
  getAllActivities,
  getActivityById,
  createActivity,
  updateActivity,
  deleteActivity
};
