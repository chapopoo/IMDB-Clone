import React, { useState, useEffect } from 'react'
import Banner from './Banner'
import Movies from './Movies';
import axios from 'axios';

const LOCAL_STORAGE_KEY = "movies";

const MOVIE_API_ENDPOINT = (Page) => `https://api.themoviedb.org/3/trending/movie/day?api_key=4b61aeb8b0e4139ab81c1daa9163dba7&language=en-US&page=${Page}`;

function Home() {
    const [movies, setMovies] = React.useState([]);
    const [page, setPage] = useState(1);
    const [watchlist, setWatchlist] = useState(JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || "[]"));
    const [firstPageMovies, setFirstPageMovies] = useState([]);

    useEffect(() => {
        axios.get(MOVIE_API_ENDPOINT(page)).then((res) => {
            const results = res.data.results;

            if (results) {
                setMovies(results);
                if (page === 1) {
                    setFirstPageMovies(results);
                }
            }
        })
    }, [page])

    return (
        <div className='flex flex-col gap-10'>
            <Banner movieName={firstPageMovies[0]?.title} url={firstPageMovies[0]?.backdrop_path} />
            <div className='text-2xl font-bold text-center m-5'>
                Trending Movies
            </div>

            <Movies watchlist={watchlist} setWatchlist={setWatchlist} movies={movies} />

            <div className="flex justify-center items-center gap-4 my-6">
                <button
                    onClick={() => setPage(page > 1 ? page - 1 : 1)}
                    className="px-5 py-2 bg-gray-800 text-white rounded-full shadow-md hover:bg-yellow-500 transition duration-200 font-semibold"
                >
                    Prev
                </button>
                <span className="px-4 py-2 bg-yellow-500 text-gray-900 rounded-full font-bold shadow">
                    Page {page}
                </span>
                <button
                    onClick={() => setPage(page + 1)}
                    className="px-5 py-2 bg-gray-800 text-white rounded-full shadow-md hover:bg-yellow-500 transition duration-200 font-semibold"
                >
                    Next
                </button>
            </div>

        </div>

    )
}

export { LOCAL_STORAGE_KEY };
export default Home