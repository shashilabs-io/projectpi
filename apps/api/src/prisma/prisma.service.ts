import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { createPrismaClient, type PrismaDbClient } from './db';

@Injectable()
export class PrismaService implements OnModuleDestroy {
  readonly db: PrismaDbClient;

  constructor() {
    this.db = createPrismaClient();
  }

  get orm() {
    return this.db.orm;
  }

  get raw() {
    return this.db.raw;
  }

  async checkHealth(): Promise<{ ok: boolean }> {
    const plan = this.db.raw.sql`SELECT 1 AS ok`
      .returnsRow({ ok: 'pg/int4@1' })
      .build();
    const row = await this.db.query(plan).firstOrThrow();
    return { ok: row.ok === 1 };
  }

  async onModuleDestroy(): Promise<void> {
    await this.db.close();
  }
}
