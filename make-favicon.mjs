import sharp from 'sharp';

const { data, info } = await sharp('Temporary Screenshots/Lewz Logo no Background.jpg')
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const pixels = new Uint8Array(data);

for (let i = 0; i < pixels.length; i += 4) {
  const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2];
  if (r > 230 && g > 230 && b > 230) {
    pixels[i + 3] = 0; // make near-white pixels transparent
  }
}

await sharp(Buffer.from(pixels), {
  raw: { width: info.width, height: info.height, channels: 4 }
})
  .resize(256, 256)
  .png()
  .toFile('favicon.png');

console.log('favicon.png created');
