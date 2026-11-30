const { execSync } = require('child_process');
const fs = require('fs');
const root = 'c:/development/aws-serverless-poc';
let out = '';
try {
  out += 'pnpm version: ' + execSync('pnpm --version', { cwd: root, encoding: 'utf8' }).trim() + '\n';
  out += 'settings file exists: ' + fs.existsSync(root + '/.pnpm-settings.yaml') + '\n';
  out += 'settings content: ' + fs.readFileSync(root + '/.pnpm-settings.yaml', 'utf8') + '\n';
  // Try listing files that might matter
  const files = fs.readdirSync(root).filter(f => f.startsWith('.pnpm'));
  out += 'pnpm files in root: ' + JSON.stringify(files) + '\n';
} catch(e) {
  out += 'ERROR: ' + e.message + '\n';
}
fs.writeFileSync(root + '/pnpm-info.txt', out);
