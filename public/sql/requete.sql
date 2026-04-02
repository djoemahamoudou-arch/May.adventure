CREATE TABLE client (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    adresse VARCHAR(255),
    numero VARCHAR(20) NOT NULL
);

INSERT INTO client (nom,prenom, adresse,numero)
VALUES ('rachid','mahamoudou','4 chemin babonbon','0639378451')




CREATE TABLE reservation (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    numero VARCHAR(20) NOT NULL,
    email VARCHAR(150) NOT NULL,
    date_reservation DATE NOT NULL,
    nombre_personnes INT NOT NULL,
    titre_sortie VARCHAR(150) NOT NULL
);

INSERT TABLE reservation (nom,prenom,numero,email,date_reservation,nombre_personnes,titre_sortie)
VALUES('mahamoudou','rachid','06397845','rachid@gmail.com','26/01/2015','4','sortie kayak')