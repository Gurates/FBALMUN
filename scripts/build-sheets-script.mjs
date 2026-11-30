import fs from 'node:fs';
import { loadServer } from './load-server.mjs';

const exports = loadServer();
const template = fs.readFileSync('scripts/google-sheets/receiver-template.gs','utf8');
fs.writeFileSync('scripts/google-sheets/Code.gs', '// Generated with node scripts/build-sheets-script.mjs\nconst APPLICATION_FIELDS = '+JSON.stringify(exports.applicationFields,null,2)+';\n\n'+template);
console.log('Generated Google Sheets receiver for five application types and song requests.');
