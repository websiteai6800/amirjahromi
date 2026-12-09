import fs from 'node:fs';
import path from 'node:path';
import { seedData } from './seed.js';

const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

let cache = null;

export function readDb() {
  if (cache) return cache;
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) {
    cache = seedData();
    fs.writeFileSync(DB_FILE, JSON.stringify(cache, null, 2));
  } else {
    cache = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  }
  return cache;
}

export function writeDb(next) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  cache = next;
  fs.writeFileSync(DB_FILE, JSON.stringify(next, null, 2));
  return cache;
}
