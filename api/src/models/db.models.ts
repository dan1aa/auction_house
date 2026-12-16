import type { Scalars } from '@prisma/orm-postgres/family-contract/types';
import { Models } from '../prisma/contract.js';

export type UserModel = Scalars<Models.public_User>
export type CategoryModel = Scalars<Models.public_Category>
export type AuctionModel = Scalars<Models.public_Auction>
