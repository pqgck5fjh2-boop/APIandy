const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

const app = express();
dotenv.config();

// MIDDLEWARE
app.use(express.json());

// ROUTEURS
const userRouter = require('./routeur/userRoutes');
const articleRouter = require('./routeur/articleRoutes');
const avisRouter = require('./routeur/avisRoutes');

// CONNEXION MONGO
mongoose
  .connect(process.env.MONGO_URI, { dbName: process.env.DB_NAME })
  .then(() => console.log('Connexion à MongoDB réussie !'))
  .catch((error) => console.log('Erreur lors de la connexion à MongoDB :', error));

// PORT
const PORT = process.env.PORT || 8000;

// PREFIX ROUTES
app.use('/api/user', userRouter);
app.use('/api/article', articleRouter);
app.use('/api/avis', avisRouter);

// TEST DU PORT
console.log(`Le serveur écoute sur le port => ${PORT}`);

// DÉMARRAGE DU SERVEUR
app.listen(PORT, () => {
  console.log(`Serveur démarré avec succès à l'adresse : http://localhost:${PORT}`);
});
