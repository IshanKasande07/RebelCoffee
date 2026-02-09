const sizeOf = require('image-size');
const path = require('path');

const imgPath = 'c:/Users/Ishan/Downloads/image-seq/frame_000_delay-0.042s.jpg';

try {
    const dimensions = sizeOf(imgPath);
    console.log(`Dimensions: ${dimensions.width}x${dimensions.height}`);
} catch (err) {
    console.error(err);
}
