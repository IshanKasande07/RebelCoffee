const fs = require('fs');
const path = require('path');

const SOURCE_DIR = 'c:/Users/Ishan/Downloads/image-seq';
const DEST_DIR = path.join(__dirname, '../public/sequence');

// Ensure destination directory exists
if (!fs.existsSync(DEST_DIR)) {
    fs.mkdirSync(DEST_DIR, { recursive: true });
}

// Read and sort files
const files = fs.readdirSync(SOURCE_DIR)
    .filter(file => file.endsWith('.jpg') || file.endsWith('.png'))
    .sort(); // alphanumeric sort should work for frame_000, frame_001...

console.log(`Found ${files.length} files in ${SOURCE_DIR}`);

files.forEach((file, index) => {
    const ext = path.extname(file);
    const newName = `${String(index).padStart(3, '0')}${ext}`;
    const srcPath = path.join(SOURCE_DIR, file);
    const destPath = path.join(DEST_DIR, newName);

    fs.copyFileSync(srcPath, destPath);
    if (index % 10 === 0) console.log(`Processed ${file} -> ${newName}`);
});

console.log('Asset processing complete.');
