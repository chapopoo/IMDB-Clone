import React from 'react'

function Banner({movieName, url}) {
    // console.log(`url(https://image.tmdb.org/t/p/original/${url})`);
    return (
        <div
            className=" backgroundImage h-[30vh] md:h-[75vh] bg-cover bg-top flex items-end"
            
            style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original/${url})` }}
            >
            
            <div className="text-white w-full text-center text-2xl">
                {movieName}
            </div>

        </div>
    )
}

export default Banner
