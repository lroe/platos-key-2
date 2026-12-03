import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { startServer } from '../../VIDEO-ENGINE/server/server.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
startServer({ projectRoot: path.resolve(__dirname, '..') });
