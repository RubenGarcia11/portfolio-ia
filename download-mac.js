const https = require('https');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const images = [
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/4/IMG_1508.jpg', name: 'mac-1' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/4/IMG_1510.jpg', name: 'mac-2' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/4/IMG_1511.jpg', name: 'mac-3' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/4/IMG_1512.jpg', name: 'mac-4' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/4/IMG_1513.jpg', name: 'mac-5' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/4/IMG_1514.jpg', name: 'mac-6' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/4/IMG_1515.jpg', name: 'mac-7' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/4/IMG_1516.jpg', name: 'mac-8' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/4/IMG_1517.jpg', name: 'mac-9' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/4/IMG_1518.jpg', name: 'mac-10' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/4/IMG_1519.jpg', name: 'mac-11' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/4/IMG_1521.jpg', name: 'mac-12' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/4/IMG_1523.jpg', name: 'mac-13' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/4/IMG_1524.jpg', name: 'mac-14' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/4/IMG_1525-2.jpg', name: 'mac-15' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/4/IMG_1527.jpg', name: 'mac-16' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/4/IMG_1528.jpg', name: 'mac-17' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/4/IMG_1532.jpg', name: 'mac-18' },
    { url: 'https://RubenGarcia11.github.io/2damasi/media/posts/4/IMG_1533.jpg', name: 'mac-19' }
];

const outDir = './src/assets/images/mac';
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
