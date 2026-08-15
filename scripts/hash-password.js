// Usage: node scripts/hash-password.js "your-new-password"
// Paste the printed line directly into ADMIN_PASSWORD_HASH in .env
const bcrypt = require('bcryptjs');

const password = process.argv[2];
if (!password) {
  console.error('Usage: node scripts/hash-password.js "your-new-password"');
  process.exit(1);
}

const hash = bcrypt.hashSync(password, 10);
// Next.js auto-expands `$VAR` syntax in .env files, which corrupts raw
// bcrypt hashes (they're full of `$`) — pre-escape it so it's safe to paste.
const escaped = hash.replace(/\$/g, '\\$');
console.log(`ADMIN_PASSWORD_HASH="${escaped}"`);
