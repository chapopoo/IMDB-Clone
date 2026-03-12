import React from 'react'

function Movie({ movie, addToWatchlist, removeFromWatchlist, isMoviePresentInWatchList }) {

    const addEmojiDiv = (
        <div onClick={() => removeFromWatchlist(movie)} className="m-4 flex justify-center h-10 w-10 items-center bg-gray-900/60 rounded-lg text-2xl">
            ❤️
        </div>
    )

    const removeEmojiDiv = (
        <div onClick={() => addToWatchlist(movie)} className="m-4 flex justify-center h-10 w-10 items-center bg-gray-900/60 rounded-lg text-2xl">
            🤍
        </div>
    )
     
    const renderEmojiDiv = (isMoviePresentInWatchList) => {
        return isMoviePresentInWatchList ? addEmojiDiv : removeEmojiDiv;
    }

    return (
        <div className="h-[50vh] w-[200px] bg-center bg-cover rounded-md hover:scale-110 duration-200 hover:cursor-pointer flex flex-col justify-between items-end" style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original/${movie.poster_path})` }}>
            <div className="text-white w-full text-center text-xl p-2 bg-gray-900/70 rounded-lg">{movie.title}</div>

            {renderEmojiDiv(isMoviePresentInWatchList)}
        </div>
    )
}

export default Movie
