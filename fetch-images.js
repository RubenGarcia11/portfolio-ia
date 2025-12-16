const https = require('https');

const url = 'https://rubengarcia11.github.io/2damasi/configuracion-inicial-raspberry-pi.html';

https.get(url, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        // Find all img src attributes
        const imgRegex = /src="([^"]*\.(jpg|jpeg|png|gif|webp))"/gi;
        const matches = [];
        let match;
        while ((match = imgRegex.exec(data)) !== null) {
            matches.push(match[1]);
        }
        console.log('Found images:');
        matches.forEach(m => console.log(m));
    });
}).on('error', err => console.error('Error:', err.message));
