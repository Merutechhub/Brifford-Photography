const { Jimp } = require('jimp');

async function removeWhiteBackground() {
  try {
    const image = await Jimp.read('public/brand-logo.png');
    console.log("Image loaded.");
    
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (x, y, idx) {
      const r = this.bitmap.data[idx];
      const g = this.bitmap.data[idx + 1];
      const b = this.bitmap.data[idx + 2];
      
      // If the pixel is very bright and has low saturation (i.e. it's white or light gray)
      // Gold will have a significant difference between R and B (e.g. 255 vs 0)
      if (r > 200 && g > 200 && b > 200) {
        // It's likely the white/gray background
        this.bitmap.data[idx + 3] = 0; // Set alpha to 0
      }
    });

    // Save as v2 to completely avoid any browser cache issues
    await image.write('public/brand-logo-v2.png');
    console.log("Aggressive background removal complete.");
  } catch (err) {
    console.error("Error processing image:", err);
  }
}

removeWhiteBackground();
