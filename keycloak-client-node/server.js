const express = require('express');
const session = require('express-session');
const Keycloak = require('keycloak-connect');

const app = express();
const memoryStore = new session.MemoryStore();

app.use(session({
  secret: 'mysecret',
  resave: false,
  saveUninitialized: true,
  store: memoryStore
}));

const keycloak = new Keycloak({ store: memoryStore });

// Protegge tutte le route con Keycloak
app.use(keycloak.middleware());

// Rotta pubblica
app.get('/', (req, res) => {
  res.send('Home page - non protetta');
});

// Rotta protetta (qualsiasi utente autenticato)
app.get('/protected', keycloak.protect(), (req, res) => {
  res.send('Questa è una pagina protetta, solo utenti autenticati possono accedervi.');
});

// Rotta protetta SOLO per ruolo "admin"
app.get('/admin', keycloak.protect('realm:admin'), (req, res) => {
  res.send('Area admin - accesso consentito solo agli utenti con ruolo ADMIN.');
});

app.listen(3000, () => {
  console.log('Server avviato su http://localhost:3000');
});
