const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = './src/assets/images/jetson';
const files = fs.readdirSync(inputDir);

async function convertToWebP() {
    for (const file of files) {
        const inputPath = path.join(inputDir, file);
        const ext = path.extname(file).toLowerCase();

        if (ext === '.jpg' || ext === '.jpeg' || ext === '.png') {
            const outputName = file.replace(/\.(jpg|jpeg|png)$/i, '.webp');
            const outputPath = path.join(inputDir, outputName);

            try {
                await sharp(inputPath)
                    .webp({ quality: 80 })
                    .toFile(outputPath);
                console.log(`Converted: ${file} -> ${outputName}`);

                // Delete original file
                fs.unlinkSync(inputPath);
                console.log(`Deleted: ${file}`);
            } catch (err) {
                console.error(`Error converting ${file}:`, err.message);
            }
        }
    }
    console.log('Done!');
}

convertToWebP();
