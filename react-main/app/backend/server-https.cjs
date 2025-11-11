const fs = require('fs');
const https = require('https');
const express = require('express');

const app = express();
app.use(express.json());

const key  = fs.readFileSync('../tls/server.key');
const cert = fs.readFileSync('../tls/server.crt');
const ca   = fs.readFileSync('../tls/ca.crt');

app.get('/public/ping', (req, res) => res.json({ ok: true, t: Date.now() }));

const server = https.createServer({
  key, cert, ca,
  requestCert: false,        // ← posa-ho a true per mTLS
  rejectUnauthorized: false  // ← en prod, true + validació estricta
}, app);

server.listen(5000, () => {
  console.log('HTTPS a https://api.localhost:5000');
});