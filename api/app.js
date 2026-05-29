const http = require('http');
const { Client } = require('pg');

// Configuration de la connexion à la base de données
const client = new Client({
  host: 'db',
  user: 'user',
  password: 'pass',
  database: 'testdb'
});

client.connect();

// Création du serveur basique
const server = http.createServer((req, res) => {
  res.end("API OK");
});

server.listen(3000);
