import { HttpAdapter } from "../../../config/adapters/http/http-adapter";
import { MovieByIdResult } from "../../../infrastructure/interfaces/movie-db.getById";
import { MovieMapper } from "../../../infrastructure/mappers/movie.mapper";

import { FullMovie } from "../../entities/movie.entity";



export const movieById = async ( movieId: Number, fetcher: HttpAdapter ): Promise<FullMovie> => {

    try {

        const movieById = await fetcher.get<MovieByIdResult>(movieId.toString());
        return MovieMapper.fromMovieByIdResultToFullMovie(movieById);

                
    } catch (error) {
        console.log(error);
        throw new Error('Error fetching movies - NowPlaying');
        
    }


}