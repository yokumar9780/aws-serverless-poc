/**
 * Packages the Next.js standalone build for Lambda Web Functions deployment.
 *
 * Usage: node scripts/package.js
 *
 * Prerequisites: Run `pnpm build` first to generate the .next/standalone output.
 *
 * What it does:
 * 1. Copies the Lambda Web Function entry point (index.js) into the standalone dir
 * 2. Copies static assets (.next/static) into the standalone dir
 * 3. Copies public assets into the standalone dir
 *
 * After running this, the .next/standalone directory is ready for deployment:
 *   aws lambda-web deploy --name order-management-frontend --code .next/standalone
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const STANDALONE = path.join(ROOT, '.next', 'standalone');

function copyDirSync(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// Verify standalone build exists
if (!fs.existsSync(path.join(STANDALONE, 'server.js'))) {
  console.error('Error: .next/standalone/server.js not found. Run the frontend build first.');
  process.exit(1);
}
if (!fs.existsSync(path.join(ROOT, '.next', 'static'))) {
  console.error('Error: .next/static not found. Run the frontend build first.');
  process.exit(1);
}

// 1. Copy entry point
console.log('Copying Lambda entry point...');
fs.copyFileSync(
  path.join(ROOT, 'index.js'),
  path.join(STANDALONE, 'index.js'),
);

// 2. Copy static assets
console.log('Copying static assets...');
copyDirSync(
  path.join(ROOT, '.next', 'static'),
  path.join(STANDALONE, '.next', 'static'),
);

// 3. Copy public assets
console.log('Copying public assets...');
copyDirSync(
  path.join(ROOT, 'public'),
  path.join(STANDALONE, 'public'),
);

console.log('Frontend packaged for Lambda Web Functions deployment.');
console.log(`Output: ${STANDALONE}`);
