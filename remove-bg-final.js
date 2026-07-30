const { Jimp } = require('jimp');

async function removeWhiteBackground() {
  try {
    const image = await Jimp.read('public/brand-logo-v2.png');
    const { width, height } = image.bitmap;
    console.log(`Image loaded: ${width}x${height}`);

    // Flood-fill style: sample corner pixels to detect background color
    // then remove everything within threshold distance
    const getPixel = (x, y) => {
      const idx = (y * width + x) * 4;
      return {
        r: image.bitmap.data[idx],
        g: image.bitmap.data[idx + 1],
        b: image.bitmap.data[idx + 2],
        a: image.bitmap.data[idx + 3],
      };
    };

    // Sample top-left corner as the background color
    const bg = getPixel(0, 0);
    console.log(`Background color: r=${bg.r} g=${bg.g} b=${bg.b}`);

    const threshold = 30; // tolerance

    image.scan(0, 0, width, height, function (x, y, idx) {
      const r = this.bitmap.data[idx];
      const g = this.bitmap.data[idx + 1];
      const b = this.bitmap.data[idx + 2];

      const dist = Math.sqrt(
        Math.pow(r - bg.r, 2) +
        Math.pow(g - bg.g, 2) +
        Math.pow(b - bg.b, 2)
      );

      if (dist <= threshold) {
        this.bitmap.data[idx + 3] = 0; // fully transparent
      }
    });

    await image.write('public/logo-final.png');
    console.log('✅ Done! Saved as public/logo-final.png');
  } catch (err) {
    console.error('Error:', err);
  }
}

removeWhiteBackground();
