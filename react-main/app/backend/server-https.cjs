/**
 * Servidor HTTPS principal para backend
 * Carga el servidor Express definido en index.js
 */

const fs = require("fs");
const https = require("https");
const path = require("path");

// ✅ Importamos tu app Express desde index.js (sin romper nada)
const app = require("./index");

// ✅ Cargar certificados TLS desde ruta absoluta dentro del contenedor Docker
const tlsPath = "/home/appuser/app/tls";
const key = fs.readFileSync(path.join(tlsPath, "server.key"));
const cert = fs.readFileSync(path.join(tlsPath, "server.crt"));
const ca = fs.readFileSync(path.join(tlsPath, "ca.crt"));

// ✅ Crear servidor HTTPS
const PORT = process.env.PORT || 5000;
const server = https.createServer(
  {
    key,
    cert,
    ca,
    requestCert: false,
    rejectUnauthorized: false, // en producción → true
  },
  app
);

// ✅ Iniciar HTTPS
server.listen(PORT, "0.0.0.0", () => {
  console.log(`🔒 Servidor HTTPS en https://localhost:${PORT}`);
});
