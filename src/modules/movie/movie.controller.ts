import { Controller } from '@nestjs/common'
import { GrpcMethod } from '@nestjs/microservices'
import type {
	GetMovieRequest,
	GetMovieResponse,
	ListMoviesRequest,
	ListMoviesResponse
} from '@teacinema-nekoo/contracts/gen/ts/movie'
import { MovieService } from './movie.service'

@Controller()
export class MovieController {
	public constructor(private readonly movieService: MovieService) {}

	@GrpcMethod('MovieService', 'ListMovies')
	public async list(data: ListMoviesRequest): Promise<ListMoviesResponse> {
		return await this.movieService.getAll(data)
	}

	@GrpcMethod('MovieService', 'GetMovie')
	public async getOne(data: GetMovieRequest): Promise<GetMovieResponse> {
		console.log(await this.movieService.getOne(data))
		return await this.movieService.getOne(data)
	}
}
