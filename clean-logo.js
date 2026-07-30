const { Jimp } = require('jimp');

async function processLogo() {
  try {
    // Load the current processed logo
    const image = await Jimp.read('public/logo-final.png');
    const { width, height } = image.bitmap;
    console.log(`Loaded: ${width}x${height}`);

    // Sample many corner/edge pixels to understand the background
    const samples = [];
    const margin = 10;
    for (let x = 0; x < margin; x++) {
      for (let y = 0; y < margin; y++) {
        const idx = (y * width + x) * 4;
        samples.push({
          r: image.bitmap.data[idx],
          g: image.bitmap.data[idx + 1],
          b: image.bitmap.data[idx + 2],
          a: image.bitmap.data[idx + 3],
        });
      }
    }
    
    // Find non-transparent samples
    const opaque = samples.filter(s => s.a > 0);
    console.log('Opaque corner samples:', opaque.slice(0, 5));

    // Now remove near-black AND near-white background pixels
    // The logo's background is a very dark near-black
    image.scan(0, 0, width, height, function (x, y, idx) {
      const r = this.bitmap.data[idx];
      const g = this.bitmap.data[idx + 1];
      const b = this.bitmap.data[idx + 2];
      const a = this.bitmap.data[idx + 3];

      if (a === 0) return; // already transparent

      // Remove near-black (background)
      const isNearBlack = r < 40 && g < 40 && b < 40;
      // Remove near-white (original white bg remnants)
      const isNearWhite = r > 230 && g > 230 && b > 230;

      if (isNearBlack || isNearWhite) {
        this.bitmap.data[idx + 3] = 0;
      }
    });

    await image.write('public/logo-clean.png');
    console.log('✅ Saved as public/logo-clean.png');
  } catch (err) {
    console.error('Error:', err);
  }
}

processLogo();
