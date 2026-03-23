import { Controller } from '@nestjs/common'
import { GrpcMethod } from '@nestjs/microservices'
import type { GetAllCategoriesResponse } from '@teacinema-nekoo/contracts/gen/ts/category'
import { CategoryService } from './category.service'

@Controller()
export class CategoryController {
	public constructor(private readonly categoryService: CategoryService) {}

	@GrpcMethod('CategoryService', 'GetAllCategories')
	public async getAll(): Promise<GetAllCategoriesResponse> {
		const categories = await this.categoryService.getAll()

		return { categories }
	}
}
