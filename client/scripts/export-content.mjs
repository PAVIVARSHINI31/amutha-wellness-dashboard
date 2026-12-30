import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const source = path.join(__dirname, '..', '..', 'server', 'data', 'content.json');
const target = path.join(__dirname, '..', 'public', 'content.json');

const content = JSON.parse(fs.readFileSync(source, 'utf8'))
  .map(({ id, day_number, date, heading, content, caption, hashtags }) => ({
    id, day_number, date, heading, content, caption, hashtags,
  }))
  .sort((a, b) => a.day_number - b.day_number);

fs.writeFileSync(target, JSON.stringify(content, null, 2));
console.log(`Exported ${content.length} days to public/content.json`);
