const fs = require('fs');
const https = require('https');
const axios = require('axios');

(async () => {
  const ca = fs.readFileSync('../tls/ca.crt');
  const agent = new https.Agent({ ca, servername: 'api.localhost' });

  const resp = await axios.get('https://api.localhost:5000/public/ping', { httpsAgent: agent });
  console.log(resp.data);
})().catch(console.error);