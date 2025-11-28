import { HttpAdapter } from "../../../config/adapters/http/http-adapter";
import { MovieResult } from "../../../infrastructure/interfaces/movie-db.responses";
import { MovieMapper } from "../../../infrastructure/mappers/movie.mapper";
import type { Movie } from "../../entities/movie.entity";



export const moviesNowPlayingUseCase = async ( fetcher: HttpAdapter ): Promise<Movie[]> => {

    try {

        const nowPlaying = await fetcher.get<MovieResult>('/now_playing');

        // return nowPlaying.results.map( result => MovieMapper.fromMovieDBResultToEntity(result));
        return nowPlaying.results.map( MovieMapper.fromMovieDBResultToEntity );

        
    } catch (error) {
        console.log(error);
        throw new Error('Error fetching movies - NowPlaying');
        
    }


}