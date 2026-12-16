import { Body, Controller, Post } from '@nestjs/common';
import { CategoriesService } from './categories.service.js';
import { CategoryDto } from '@auction-platform/shared'
import { CategoryModel } from '../models/db.models.js';

@Controller('categories')
export class CategoriesController {
  constructor(
    private readonly categoriesService: CategoriesService,
  ) { }

  @Post('')
  async createCategory(@Body() category: CategoryDto): Promise<CategoryModel> {
    return await this.categoriesService.createCategory(category)
  }
}
