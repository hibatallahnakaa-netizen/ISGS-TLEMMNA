// config/db.js — connexion à MySQL avec un "pool"
// Un pool garde plusieurs connexions et en recrée une automatiquement si MySQL coupe :
// le serveur ne plante plus avec ECONNRESET.
const mysql = require('mysql2');

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'isgs_tlemmna_db',
  dateStrings: true,
  waitForConnections: true,
  connectionLimit: 10
});

// Test de connexion au démarrage
db.getConnection((err, connection) => {
  if (err) {
    console.error('Erreur de connexion MySQL :', err.message);
    return;
  }
  console.log('Connecté à MySQL (isgs_tlemmna_db)');
  connection.release();
});

module.exports = db;