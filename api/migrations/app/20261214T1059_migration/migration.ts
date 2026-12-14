#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/795ed0a69397656fac2bfd3b52431804360f879659e315298eb69ec81b8d5eec/contract';
import endContract from '../../snapshots/795ed0a69397656fac2bfd3b52431804360f879659e315298eb69ec81b8d5eec/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/87de23702a3a1072eb8e50c5df4577f3bcb46afead5f6b9a632b8a8b890f81b8/contract';
import startContract from '../../snapshots/87de23702a3a1072eb8e50c5df4577f3bcb46afead5f6b9a632b8a8b890f81b8/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropDefault({ schema: 'public', table: 'Auction', column: 'deleted_at' }),
      this.createTable({
        schema: 'public',
        table: 'AuctionImages',
        columns: [
          col('auction_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('position', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('url', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Notification',
        columns: [
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('payload', 'jsonb', { notNull: true, codecRef: { codecId: 'pg/jsonb@1' } }),
          col('read_at', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('type', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('user_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Watchlist',
        columns: [
          col('auction_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('user_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'AuctionImages',
        constraint: 'AuctionImages_auction_id_position_key',
        columns: ['auction_id', 'position'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Watchlist',
        constraint: 'Watchlist_user_id_auction_id_key',
        columns: ['user_id', 'auction_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'AuctionImages',
        index: 'AuctionImages_auction_id_idx_0e431f7e',
        columns: ['auction_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Notification',
        index: 'Notification_user_id_idx_6c952402',
        columns: ['user_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Watchlist',
        index: 'Watchlist_auction_id_idx_0e431f7e',
        columns: ['auction_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Watchlist',
        index: 'Watchlist_user_id_idx_6c952402',
        columns: ['user_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'AuctionImages',
        foreignKey: {
          name: 'AuctionImages_auction_id_fkey',
          columns: ['auction_id'],
          references: { schema: 'public', table: 'Auction', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Notification',
        foreignKey: {
          name: 'Notification_user_id_fkey',
          columns: ['user_id'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Watchlist',
        foreignKey: {
          name: 'Watchlist_auction_id_fkey',
          columns: ['auction_id'],
          references: { schema: 'public', table: 'Auction', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Watchlist',
        foreignKey: {
          name: 'Watchlist_user_id_fkey',
          columns: ['user_id'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
