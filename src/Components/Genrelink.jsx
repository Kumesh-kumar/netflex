import React from 'react'
import { Link } from "react-router-dom"
const GenreLinks = ({ genres, plateform }) => {
    return (
        <div className='py-3 flex items-center gap-2 flex-wrap '>
            {
                genres.map((genre) => (
                    <Link to={`/browsebygenre/${plateform}/${genre.id}`} className='px-4 py-1 bg-yellow-400 text-slate-950 font-semibold text-decoration-none rounded-full  sm:text-sm md:text-base lg:text-lg xl:text-xl' key={genre.id}>{genre.name}</Link>
                ))
            }
        </div>
    )
}

export default GenreLinks