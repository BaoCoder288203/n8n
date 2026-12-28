#!/usr/bin/env node

import { createRequire } from 'module';
const require = createRequire(import.meta.url);
import { execute } from '@oclif/core';

await execute({ dir: import.meta.url });
