#!/usr/bin/env node
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
import { execSync } from 'node:child_process';

// Skip lefthook install in CI or Docker build
if (process.env.CI || process.env.DOCKER_BUILD) {
	process.exit(0);
}

execSync('pnpm lefthook install', { stdio: 'inherit' });
