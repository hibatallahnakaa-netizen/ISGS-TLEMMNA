// routes/activityRoute.js — monté sur /api/activities dans server.jsx
const express = require('express');
const router = express.Router();
const {
  getAllActivities,
  getActivityById,
  createActivity,
  updateActivity,
  deleteActivity
} = require('../controllers/activityController');

router.get('/', getAllActivities);      // GET    /api/activities
router.get('/:id', getActivityById);    // GET    /api/activities/:id
router.post('/', createActivity);       // POST   /api/activities
router.put('/:id', updateActivity);     // PUT    /api/activities/:id
router.delete('/:id', deleteActivity);  // DELETE /api/activities/:id

module.exports = router;
