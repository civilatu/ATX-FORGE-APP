const localtunnel = require('localtunnel');

(async () => {
  try {
    const subdomain = 'atx-forge-' + Math.floor(1000 + Math.random() * 9000);
    const tunnel = await localtunnel({ port: 3000, subdomain });
    console.log('\n=========================================');
    console.log('LIVE HTTPS MOBILE URL: ' + tunnel.url);
    console.log('=========================================\n');
    
    tunnel.on('close', () => {
      console.log('Tunnel closed');
    });
    tunnel.on('error', (err) => {
      console.error('Tunnel error:', err);
    });
  } catch (err) {
    console.error('Failed to create tunnel:', err);
  }
})();
