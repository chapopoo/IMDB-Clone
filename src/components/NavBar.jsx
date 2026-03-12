import React from 'react'
import Logo from '../MovieLogo.jpeg'
import { Link } from 'react-router-dom'

function NavBar() {
    return (
        <div className='flex space-x-5 items-center pl-3 py-4'>
            <Link to="/">
                <img className="w-[50px] h-[50px]" src={Logo}/>
            </Link>

            <Link className="text-blue-500 text-3xl font-bold" to="/">Movies</Link>

            <Link className="text-blue-500 text-3xl font-bold" to="/watchlist">WatchList</Link>
        </div>
    )
}

export default NavBar
