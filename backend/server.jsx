// server.jsx — point d'entrée du backend
const express = require('express');
const cors = require('cors');

const authRoute = require('./routes/authRoute');
const activityRoute = require('./routes/activityRoute');

const app = express();

app.use(cors());          // autorise React (localhost:5173) à appeler l'API (localhost:5000)
app.use(express.json());  // transforme le JSON reçu en objet dans req.body

app.use('/api/auth', authRoute);
app.use('/api/activities', activityRoute);

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
