import React from 'react'
import Movie from './Movie'
import { LOCAL_STORAGE_KEY } from './Home';

function Movies({movies, setWatchlist, watchlist}) {
    const addToWatchlist = (movie) => {
        const updatedWatchlist = [...watchlist, movie];
        setWatchlist([...watchlist, movie]);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedWatchlist))
    }

    const removeFromWatchlist = (movie) => {
        const filteredWatchList = watchlist.filter((item) => item.id !== movie.id);
        setWatchlist(filteredWatchList)
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(filteredWatchList))
    }
    return (
        <div className='flex justify-evenly flex-wrap gap-8 '>
            {movies.map((moviesObj) => {
                const isMoviePresentInWatchList = watchlist.find((item) => {
                    return item.id === moviesObj.id 
                })
                return (
                    <Movie isMoviePresentInWatchList={isMoviePresentInWatchList} addToWatchlist={addToWatchlist} removeFromWatchlist={removeFromWatchlist} key={moviesObj.title} movie={moviesObj}/>
                )
            })}
        </div>
    )
}

export default Movies
