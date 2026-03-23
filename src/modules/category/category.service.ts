import { Injectable } from '@nestjs/common'
import { CategoryRepository } from './category.repository'

@Injectable()
export class CategoryService {
	public constructor(
		private readonly categoryRepository: CategoryRepository
	) {}

	public async getAll() {
		return await this.categoryRepository.findAll()
	}
}
