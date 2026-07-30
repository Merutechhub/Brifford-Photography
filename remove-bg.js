const { Jimp } = require('jimp');

async function removeWhiteBackground() {
  try {
    const image = await Jimp.read('public/brand-logo.png');
    console.log("Image loaded.");
    
    const targetColor = { r: 255, g: 255, b: 255 }; // White
    const distanceThreshold = 50; // Tolerance for off-white

    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (x, y, idx) {
      const red = this.bitmap.data[idx];
      const green = this.bitmap.data[idx + 1];
      const blue = this.bitmap.data[idx + 2];
      
      const distance = Math.sqrt(
        Math.pow(red - targetColor.r, 2) +
        Math.pow(green - targetColor.g, 2) +
        Math.pow(blue - targetColor.b, 2)
      );

      // If the color is close to white, make it transparent
      if (distance < distanceThreshold) {
        this.bitmap.data[idx + 3] = 0; // Alpha channel
      }
    });

    // Write back with a new name to bust cache
    await image.write('public/brand-logo-transparent.png');
    console.log("Background removed and saved as brand-logo-transparent.png!");
  } catch (err) {
    console.error("Error processing image:", err);
  }
}

removeWhiteBackground();
