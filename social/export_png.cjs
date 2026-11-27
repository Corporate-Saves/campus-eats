/* eslint-disable @typescript-eslint/no-require-imports -- This helper runs as CommonJS. */
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');

const root = path.join(__dirname, 'carousels');

async function main() {
  const folders = fs.readdirSync(root, { withFileTypes: true }).filter(entry => entry.isDirectory());
  for (const folder of folders) {
    const dir = path.join(root, folder.name);
    for (const file of fs.readdirSync(dir).filter(name => name.endsWith('.svg'))) {
      await sharp(path.join(dir, file)).png().toFile(path.join(dir, file.replace(/\.svg$/, '.png')));
    }
  }
  console.log(`Exported ${folders.length * 4} PNG slides`);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
