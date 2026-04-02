// Importer le framework Express
const express = require('express')
const app = express();

// Importer MySQL et le middleware de connexion
 const mysql2 = require("mysql2");
 const myConnection = require('express-myconnection');

// Permet de lire les données envoyées en formulaire (POST)
app.use(express.urlencoded({extended: false}));

// Permet de lire les données envoyées en JSON
 app.use(express.json());

// Configuration de la connexion à la base de données
 const optionConnectionBasesDeDonnees = {
    host: "localhost",      // Adresse du serveur MySQL
    user:"root",            // Nom d'utilisateur MySQL
    password:"Rachid@0607",  // Mot de passe MySQL
    database:"mayadventure", // Nom de la base de données
    port:3306               // Port MySQL (par défaut 3306)
};

// Middleware pour connecter MySQL à Express (mode pool = plusieurs connexions)
 app.use(myConnection(mysql2, optionConnectionBasesDeDonnees, "pool"));

// Définir le dossier des vues (fichiers EJS)
app.set('views', './views');

// Définir le moteur de template (EJS)
app.set('view engine','ejs');

// Définir le dossier public pour les fichiers statiques (CSS, images, JS)
app.use(express.static('public'));

// Route pour afficher la page accueil
app.get('/api/accueil',(req,res)=>{
    console.log("Je passe dans /api/accueil"); // Message dans la console
    res.render('accueil'); // Affiche le fichier accueil.ejs
});





app.get('/api/acheter',(req,res)=>{
    console.log("Je passe dans /api/acheter"); // Message dans la console
    res.render('acheter'); // Affiche le fichier reserve.ejs
});





app.get('/api/reservation', (req, res) => {
    req.getConnection((err, connection) => {
        if(err) {
            console.log(err);
            res.send("Erreur de connexion à la base");
        } else {
            connection.query("SELECT * FROM reservation", (err, resultatReservation) => {
                if(err) {
                    console.log(err);
                    res.send("Erreur lors de la récupération des réservations");
                } else {
                    // On envoie le tableau au template EJS
                    res.render('reservation', { resultatReservation });
                }
            });
        }
    });
});



app.post('/api/reservation', (req, res) => {
    const { nom, prenom, numero, email, date_reservation, nombre_personnes, titre_sortie } = req.body;

    req.getConnection((err, connection) => {
        if (err) {
            console.log(err);
            res.send("Erreur de connexion à la base");
        } else {
            const sql = "INSERT INTO reservation (nom, prenom, numero, email, date_reservation, nombre_personnes, titre_sortie) VALUES (?, ?, ?, ?, ?, ?, ?)";

            connection.query(
                sql,
                [nom, prenom, numero, email, date_reservation, nombre_personnes, titre_sortie],
                (err, result) => {
                    if (err) {
                        console.log(err);
                        res.send("Erreur lors de l'enregistrement");
                    } else {
                        res.redirect('/api/reservation');
                    }
                }
            );
        }
    });
});






app.get('/api/client', (req, res) => {
    req.getConnection((err, connection) => {
        if(err) {
            console.log(err);
            res.send("Erreur de connexion à la base");
        } else {
            connection.query("SELECT * FROM client", (err, resultatClient) => {
                if(err) {
                    console.log(err);
                    res.send("Erreur lors de la récupération des clients");
                } else {
                    // On envoie le tableau au template EJS
                    res.render('client', { resultatClient });
                }
            });
        }
    });
});



app.post('/api/client',(req,res)=>{
  const {nom,prenom, adresse,numero,email} = req.body;
  const requeteSql = "INSERT INTO client (nom,prenom, adresse,numero,email) VALUES(?,?,?,?,?)";
  const ordreChamps = [nom,prenom, adresse,numero,email];

  req.getConnection((erreur, connection) => {
    if(erreur) { console.log(erreur); } 
    else {
      connection.query(requeteSql, ordreChamps, (err, nouveauMembre) => {
        if(err) { console.log(err); } 
        else { res.redirect("/api/reservation"); }
      });
    }
  });
});

















module.exports = app;