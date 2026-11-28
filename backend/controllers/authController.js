// controllers/authController.js — logique Register / Login
const bcrypt = require('bcrypt');
const User = require('../models/userModel');

// POST /api/auth/register
const register = (req, res) => {
  const { username, password } = req.body;

  // 1. Vérifier les champs
  if (!username || !password) {
    return res.status(400).json({ message: 'Username et password sont obligatoires' });
  }

  // 2. Vérifier que le username n'existe pas déjà
  User.findByUsername(username, (err, results) => {
    if (err) return res.status(500).json({ message: 'Erreur serveur' });
    if (results.length > 0) {
      return res.status(409).json({ message: 'Ce username existe déjà' });
    }

    // 3. Hacher le mot de passe (10 = nombre de "salt rounds")
    bcrypt.hash(password, 10, (err, hash) => {
      if (err) return res.status(500).json({ message: 'Erreur de hachage' });

      // 4. Enregistrer l'utilisateur avec le hash (jamais le mot de passe en clair)
      User.createUser(username, hash, (err, result) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur' });
        res.status(201).json({
          message: 'Compte créé',
          id: result.insertId,
          username
        });
      });
    });
  });
};

// POST /api/auth/login
const login = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username et password sont obligatoires' });
  }

  // 1. Chercher l'utilisateur
  User.findByUsername(username, (err, results) => {
    if (err) return res.status(500).json({ message: 'Erreur serveur' });
    if (results.length === 0) {
      return res.status(401).json({ message: 'Username ou mot de passe incorrect' });
    }

    const user = results[0];

    // 2. Comparer le mot de passe saisi avec le hash stocké
    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) return res.status(500).json({ message: 'Erreur serveur' });
      if (!isMatch) {
        return res.status(401).json({ message: 'Username ou mot de passe incorrect' });
      }

      // 3. Succès : on renvoie les infos utiles (JAMAIS le password)
      res.json({ message: 'Connexion réussie', id: user.id, username: user.username });
    });
  });
};

module.exports = { register, login };
