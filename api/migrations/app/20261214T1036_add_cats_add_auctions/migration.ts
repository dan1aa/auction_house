#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/1c59f4ef32fabae3e6e2530f61c64a2dc1ab049674bb668af145cd1e2c1753b2/contract';
import startContract from '../../snapshots/1c59f4ef32fabae3e6e2530f61c64a2dc1ab049674bb668af145cd1e2c1753b2/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/505a3e6d4c440ff0d16c2bb3df141c58f50132698e47c4a7bc012a9ce91f8cd7/contract';
import endContract from '../../snapshots/505a3e6d4c440ff0d16c2bb3df141c58f50132698e47c4a7bc012a9ce91f8cd7/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      ...this.renameColumn({
        schema: 'public',
        table: 'User',
        column: 'createdAt',
        to: 'created_at',
      }),
      this.createTable({
        schema: 'public',
        table: 'Auction',
        columns: [
          col('categoryId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('current_price', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('deleted_at', 'timestamptz(3)', {
            default: lit(null),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('ends_at', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('min_increment', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('sellerId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('start_price', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('starts_at', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('status', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('winnerId', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Auction_status_check_5bcb8370',
            sql`"status" IN ('DRAFT', 'SCHEDULED', 'ACTIVE', 'ENDED', 'CANCELLED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Category',
        columns: [
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('parent_id', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('slug', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Auction',
        index: 'Auction_categoryId_idx_15c304f2',
        columns: ['categoryId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Auction',
        index: 'Auction_sellerId_idx_d71255f2',
        columns: ['sellerId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Auction',
        index: 'Auction_winnerId_idx_5f7e5024',
        columns: ['winnerId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Category',
        index: 'Category_parent_id_idx_ab33b399',
        columns: ['parent_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Auction',
        foreignKey: {
          name: 'Auction_categoryId_fkey',
          columns: ['categoryId'],
          references: { schema: 'public', table: 'Category', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Auction',
        foreignKey: {
          name: 'Auction_sellerId_fkey',
          columns: ['sellerId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Auction',
        foreignKey: {
          name: 'Auction_winnerId_fkey',
          columns: ['winnerId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Category',
        foreignKey: {
          name: 'Category_parent_id_fkey',
          columns: ['parent_id'],
          references: { schema: 'public', table: 'Category', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
