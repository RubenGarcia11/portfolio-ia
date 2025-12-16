const https = require('https');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const images = [
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/6/Captura-de-pantalla-2025-12-04-a-las-20.14.58.png', name: 'benchmark' }
];

const outDir = './src/assets/images/comparativa';
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

async function downloadAndConvert(img) {
    return new Promise((resolve, reject) => {
        const webpPath = path.join(outDir, `${img.name}.webp`);

        https.get(img.url, (res) => {
            if (res.statusCode !== 200) {
                console.error(`Failed ${img.name}: ${res.statusCode}`);
                return resolve();
            }

            const chunks = [];
            res.on('data', chunk => chunks.push(chunk));
            res.on('end', async () => {
                try {
                    const buffer = Buffer.concat(chunks);
                    await sharp(buffer).webp({ quality: 80 }).toFile(webpPath);
                    console.log(`Done: ${img.name}.webp`);
                    resolve();
                } catch (err) {
                    console.error(`Error ${img.name}:`, err.message);
                    resolve();
                }
            });
        }).on('error', err => {
            console.error(`Error ${img.name}:`, err.message);
            resolve();
        });
    });
}

async function main() {
    for (const img of images) {
        await downloadAndConvert(img);
    }
    console.log('All done!');
}

main();
