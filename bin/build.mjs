#!/usr/bin/env node
// Builds dist/ for Netlify: the static app (site/), the content files and the shared renderer.
// No bundler on purpose: plain files, so the deployed code is the code you read.
import { rmSync, mkdirSync, cpSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
cpSync(join(root, 'site'), dist, { recursive: true });
cpSync(join(root, 'content'), join(dist, 'content'), { recursive: true });
cpSync(join(root, 'src'), join(dist, 'src'), { recursive: true });
console.log('Built dist/');
