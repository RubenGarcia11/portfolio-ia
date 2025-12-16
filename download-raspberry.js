const https = require('https');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const images = [
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/3/IMG_1495.jpg', name: 'paso-1' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/3/IMG_1496.jpg', name: 'paso-2' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/3/IMG_1497-2.jpg', name: 'paso-3' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/3/IMG_1498.jpg', name: 'paso-4' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/3/IMG_1500.jpg', name: 'paso-5' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/3/IMG_1502.jpg', name: 'paso-6' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/3/IMG_1503.jpg', name: 'paso-7' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/3/IMG_1504.jpg', name: 'paso-8' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/3/IMG_1505.jpg', name: 'paso-9' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/3/IMG_1506.jpg', name: 'paso-10' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/3/IMG_1507.jpg', name: 'paso-11' }
];

const outDir = './src/assets/images/raspberry';
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

async function downloadAndConvert(img) {
    return new Promise((resolve, reject) => {
        const tempPath = path.join(outDir, `${img.name}.jpg`);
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
