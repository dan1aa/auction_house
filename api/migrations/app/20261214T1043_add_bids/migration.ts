#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/505a3e6d4c440ff0d16c2bb3df141c58f50132698e47c4a7bc012a9ce91f8cd7/contract';
import startContract from '../../snapshots/505a3e6d4c440ff0d16c2bb3df141c58f50132698e47c4a7bc012a9ce91f8cd7/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/87de23702a3a1072eb8e50c5df4577f3bcb46afead5f6b9a632b8a8b890f81b8/contract';
import endContract from '../../snapshots/87de23702a3a1072eb8e50c5df4577f3bcb46afead5f6b9a632b8a8b890f81b8/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      ...this.renameColumn({
        schema: 'public',
        table: 'Auction',
        column: 'categoryId',
        to: 'category_id',
      }),
      ...this.renameColumn({
        schema: 'public',
        table: 'Auction',
        column: 'sellerId',
        to: 'seller_id',
      }),
      ...this.renameColumn({
        schema: 'public',
        table: 'Auction',
        column: 'winnerId',
        to: 'winner_id',
      }),
      this.createTable({
        schema: 'public',
        table: 'Bid',
        columns: [
          col('amount', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('auction_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('bidder_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Bid',
        constraint: 'Bid_auction_id_amount_key',
        columns: ['auction_id', 'amount'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Bid',
        index: 'Bid_auction_id_idx_0e431f7e',
        columns: ['auction_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Bid',
        index: 'Bid_bidder_id_idx_268bba30',
        columns: ['bidder_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Bid',
        foreignKey: {
          name: 'Bid_auction_id_fkey',
          columns: ['auction_id'],
          references: { schema: 'public', table: 'Auction', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Bid',
        foreignKey: {
          name: 'Bid_bidder_id_fkey',
          columns: ['bidder_id'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
