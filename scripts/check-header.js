const fs = require('fs');

const file = 'c:/Users/Ishan/Downloads/image-seq/frame_000_delay-0.042s.jpg';
const buffer = fs.readFileSync(file);

let offset = 2;
while (offset < buffer.length) {
    // Check for 0xFF marker
    if (buffer[offset] !== 0xFF) {
        offset++;
        continue;
    }

    const marker = buffer[offset + 1];

    // SOF0 (Baseline DCT), SOF2 (Progressive DCT)
    if (marker === 0xC0 || marker === 0xC2) {
        const height = buffer.readUInt16BE(offset + 5);
        const width = buffer.readUInt16BE(offset + 7);
        console.log(`Resolution: ${width}x${height}`);
        break;
    }

    // Move to next marker
    offset += 2 + buffer.readUInt16BE(offset + 2);
}
