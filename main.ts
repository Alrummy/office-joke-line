const fs = require('node:fs');
const path = require('node:path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
// The joke is that both communication channels keep turning into meetings.
fs.writeFileSync(path.join(outDir, 'entry.txt'), 'Our meetings could be emails, but our emails keep scheduling meetings.\n', 'utf8');
