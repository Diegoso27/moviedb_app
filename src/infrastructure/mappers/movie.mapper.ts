import { FullMovie, Movie } from "../../core/entities/movie.entity";
import { MovieByIdResult } from "../interfaces/movie-db.getById";
import type { Result } from "../interfaces/movie-db.responses";

export class MovieMapper {


    static fromMovieDBResultToEntity(result: Result): Movie {

        return {
            id: result.id,
            title: result.title,
            description: result.overview,
            releaseData: new Date(result.release_date),
            rating: result.vote_average,
            poster: `https://image.tmdb.org/t/p/w500${result.poster_path}`,
            backdrop: `https://image.tmdb.org/t/p/w500${result.backdrop_path}`
        }
    }


    static fromMovieByIdResultToFullMovie(movieById: MovieByIdResult): FullMovie {


        const genreNames: string[] = movieById.genres.map( genre => genre.name );
        const companyNames: string[] = movieById.production_companies.map( company => company.name );


        return {
            id: movieById.id,
            title: movieById.title,
            description: movieById.overview,
            releaseData: new Date(movieById.release_date),
            rating: movieById.vote_average,
            poster: `https://image.tmdb.org/t/p/w500${movieById.poster_path}`,
            backdrop: `https://image.tmdb.org/t/p/w500${movieById.backdrop_path}`,
            genres: genreNames,
            duration: movieById.runtime,
            budget: movieById.budget,
            originalTitle: movieById.original_title,
            productionCompanies: companyNames
        }
    }






}