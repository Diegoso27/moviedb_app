import { useEffect, useState } from "react"
import type { Movie } from "../../core/entities/movie.entity"
import * as useCases from '../../core/use-cases';
import { movieDBFetcher } from "../../config/adapters/movieDB.adapter";


let popularPageNumber = 1;
let topRatedPageNumber = 1;
let upcomingPageNumber = 1;

export const useMovies = () => {

    const [isLoading, setIsLoading] = useState(true);
    const [nowPlaying, setNowPlaying] = useState<Movie[]>([]);
    const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
    const [upcomingMovies, setUpcomingMovies] = useState<Movie[]>([]);
    const [topRatedMovies, setTopRatedMovies] = useState<Movie[]>([]);

    useEffect(() => {

        initialLoad();
    }, [])

    const initialLoad = async () => {

        const [
            nowPlaying,
            popularMovies,
            topRatedMovies,
            upcomingMovies
        ] = await Promise.all([
            useCases.moviesNowPlayingUseCase(movieDBFetcher),
            useCases.moviesPopularUseCase(movieDBFetcher),
            useCases.moviesTopRatedUseCase(movieDBFetcher),
            useCases.moviesUpcomingUseCase(movieDBFetcher),
        ]);


        setNowPlaying(nowPlaying);
        setPopularMovies(popularMovies);
        setTopRatedMovies(topRatedMovies);
        setUpcomingMovies(upcomingMovies);


        setIsLoading(false);



    }



    return {
        isLoading,
        nowPlaying,
        popularMovies,
        topRatedMovies,
        upcomingMovies,

        // Methods
        popularNextPage: async () => {
            popularPageNumber++;
            const popularMovies = await useCases.moviesPopularUseCase( movieDBFetcher, {
                page: popularPageNumber
            });
            console.log('mas pelis', popularPageNumber);
            setPopularMovies( prev => [...prev, ...popularMovies] );
        },

        topRatedNextPage: async () => {
            topRatedPageNumber++;
            const topRatedMovies = await useCases.moviesTopRatedUseCase( movieDBFetcher, {
                page: topRatedPageNumber
            })
            console.log('Mas toprated movies ', topRatedPageNumber );
            setTopRatedMovies( prev => [ ...prev, ...topRatedMovies ] );
        },

        upcomingNextPage: async () => {
            upcomingPageNumber++;
            const upcomingMovies = await useCases.moviesUpcomingUseCase( movieDBFetcher, {
                page: upcomingPageNumber
            });
            console.log('Mas upcoming movies ', upcomingPageNumber);
            setUpcomingMovies( prev => [ ...prev, ...upcomingMovies ] );
        }
    }


}