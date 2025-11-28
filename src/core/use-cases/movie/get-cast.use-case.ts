import { HttpAdapter } from "../../../config/adapters/http/http-adapter";
import { MovieCredits } from "../../../infrastructure/interfaces/movie-db.getById";
import { CastMapper } from "../../../infrastructure/mappers/cast.mapper";
import { Cast } from "../../entities/cast.entity";

export const getMovieCastUseCase = async (movieId: number, fetcher: HttpAdapter): Promise<Cast[]> => {

    try {

        const { cast } = await fetcher.get<MovieCredits>(`/${movieId}/credits`);
        const actors = cast.map(CastMapper.fromMovieDBCastToEntity);
        return actors;

    } catch (error) {
        throw new Error("Can't get movie cast")
    }


}