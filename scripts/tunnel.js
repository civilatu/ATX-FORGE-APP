const localtunnel = require('localtunnel');

async function startTunnel() {
  try {
    const subdomain = 'atx-forge-5466';
    const tunnel = await localtunnel({ port: 3000, subdomain });
    console.log('\n=========================================');
    console.log('LIVE HTTPS MOBILE URL: ' + tunnel.url);
    console.log('TUNNEL PASSWORD: 212.8.253.138');
    console.log('=========================================\n');

    tunnel.on('close', () => {
      console.log('Tunnel connection closed. Reconnecting in 3s...');
      setTimeout(startTunnel, 3000);
    });

    tunnel.on('error', (err) => {
      console.error('Tunnel error, reconnecting...', err);
      setTimeout(startTunnel, 3000);
    });
  } catch (err) {
    console.error('Error establishing tunnel, retrying in 3s...', err);
    setTimeout(startTunnel, 3000);
  }
}

startTunnel();
