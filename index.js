// Importation du module HTTP natif de Node.js pour créer le serveur
const http = require('http');

// Importation de l'application Express configurée depuis le fichier app.js
const app = require('./app');

// Définition du numéro de port sur lequel le serveur va écouter
const port = 2609;

// Création du serveur HTTP en utilisant l'application Express comme gestionnaire de requêtes
const monServeur = http.createServer(app);

// Démarrage du serveur sur le port défini, avec un message de confirmation dans la console
monServeur.listen(port, () => {
    console.log("Serveur démarré sur le port",port);
});