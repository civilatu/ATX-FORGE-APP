const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);

const localtunnel = require('localtunnel');
const https = require('https');

// Keep process alive indefinitely
setInterval(() => {}, 60000);

function getTunnelPassword() {
  return new Promise((resolve) => {
    https.get('https://loca.lt/mytunnelpassword', (res) => {
      let data = '';
      res.on('data', (c) => (data += c));
      res.on('end', () => resolve(data.trim() || '135.136.39.5'));
    }).on('error', () => resolve('135.136.39.5'));
  });
}

let activeTunnel = null;

async function startTunnel() {
  try {
    if (activeTunnel) {
      try { activeTunnel.close(); } catch (e) {}
    }

    const password = await getTunnelPassword();
    const subdomain = 'atx-appforge-live';
    const tunnel = await localtunnel({
      port: 3000,
      subdomain,
      local_host: '127.0.0.1'
    });
    activeTunnel = tunnel;

    console.log('\n=========================================');
    console.log('LIVE HTTPS MOBILE URL: ' + tunnel.url);
    console.log('TUNNEL PASSWORD: ' + password);
    console.log('=========================================\n');

    tunnel.on('close', () => {
      console.log('Tunnel closed. Reconnecting in 3s...');
      setTimeout(startTunnel, 3000);
    });

    tunnel.on('error', (err) => {
      console.error('Tunnel error:', err.message);
      setTimeout(startTunnel, 3000);
    });
  } catch (err) {
    console.error('Failed to create tunnel, retrying in 3s...', err.message);
    setTimeout(startTunnel, 3000);
  }
}

process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err.message);
  setTimeout(startTunnel, 3000);
});

startTunnel();
