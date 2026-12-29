import 'dotenv/config';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.js';

const contractJson: unknown = JSON.parse(
  readFileSync(join(__dirname, 'contract.json'), 'utf8'),
);

export const contract = contractFromJson<Contract>(contractJson);

export function createPrismaClient(url = process.env['DATABASE_URL']) {
  if (!url) {
    throw new Error('DATABASE_URL environment variable is not set.');
  }

  return postgres({
    contract,
    url,
  });
}

export type PrismaDbClient = ReturnType<typeof createPrismaClient>;
