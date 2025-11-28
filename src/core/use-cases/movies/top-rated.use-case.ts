import { HttpAdapter } from "../../../config/adapters/http/http-adapter";
import { MovieResult } from "../../../infrastructure/interfaces/movie-db.responses";
import { MovieMapper } from "../../../infrastructure/mappers/movie.mapper";
import { Movie } from "../../entities/movie.entity";


interface Options {
    limit?: number;
    page?: number;
}


export const moviesTopRatedUseCase = async (fetcher: HttpAdapter, options?: Options): Promise<Movie[]> => {

    try {

        const topRatedMovies = await fetcher.get<MovieResult>('/top_rated', {
            params: {
                page: options?.page ?? 1
            }
        });
        return topRatedMovies.results.map(MovieMapper.fromMovieDBResultToEntity)

    } catch (error) {

        throw new Error('Error fetching top rated movies.')

    }



}