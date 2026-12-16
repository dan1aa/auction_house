import { Injectable } from '@nestjs/common';
import { CategoryModel } from '../models/db.models.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class CategoriesService {
  constructor(private readonly prismaService: PrismaService) { }

  async createCategory(category: any): Promise<CategoryModel> {
    return await this.prismaService.db.orm.public.Category.create(category)
  }
}
