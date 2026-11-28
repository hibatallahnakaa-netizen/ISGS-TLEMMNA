// models/userModel.js — requêtes SQL sur la table users
const db = require('../config/db');

// Chercher un utilisateur par son username
const findByUsername = (username, callback) => {
  db.query('SELECT * FROM users WHERE username = ?', [username], callback);
};

// Ajouter un utilisateur (le password reçu est DÉJÀ hashé par le controller)
const createUser = (username, hashedPassword, callback) => {
  db.query(
    'INSERT INTO users (username, password) VALUES (?, ?)',
    [username, hashedPassword],
    callback
  );
};

module.exports = { findByUsername, createUser };
