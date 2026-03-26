'use strict';

const sharp = require('sharp');
const { default: pngToIco } = require('png-to-ico');
const fs = require('fs');
const path = require('path');

const svgPath = path.join(__dirname, '..', 'assets', 'icon.svg');
const pngPath = path.join(__dirname, '..', 'assets', 'icon.png');
const icoPath = path.join(__dirname, '..', 'assets', 'icon.ico');

const sizes = [16, 32, 48, 64, 128, 256];

async function main() {
  const svgBuffer = fs.readFileSync(svgPath);

  const pngBuffers = await Promise.all(
    sizes.map((size) =>
      sharp(svgBuffer).resize(size, size).png().toBuffer()
    )
  );

  // Save 256×256 as the main PNG
  fs.writeFileSync(pngPath, pngBuffers[pngBuffers.length - 1]);
  console.log(`Written: ${pngPath}`);

  const icoBuffer = await pngToIco(pngBuffers);
  fs.writeFileSync(icoPath, icoBuffer);
  console.log(`Written: ${icoPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
