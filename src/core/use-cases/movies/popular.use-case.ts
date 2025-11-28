import { HttpAdapter } from "../../../config/adapters/http/http-adapter";
import { MovieResult } from "../../../infrastructure/interfaces/movie-db.responses";
import { MovieMapper } from "../../../infrastructure/mappers/movie.mapper";
import { Movie } from "../../entities/movie.entity";

interface Options {
    page?: number;
    limit?: number;
}

export const moviesPopularUseCase = async ( fetcher: HttpAdapter, options?: Options ): Promise<Movie[]> => {

    try {

        const populargMovies = await fetcher.get<MovieResult>('/popular', {
            params: {
                page: options?.page ?? 1

            }
        });
        return populargMovies.results.map(MovieMapper.fromMovieDBResultToEntity)

    } catch (error) {

        throw new Error('Error fetching top rated movies.')

    }



}