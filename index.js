const http = require('http');
const app = require('./app');

const port = 2609;

const monServeur = http.createServer(app);

monServeur.listen(port, () => {
    console.log("Serveur démarré sur le port",port);
});