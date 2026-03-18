import React from 'react'
import { IMG_URL } from '../Helper/api-requests'
import Rating from './Rating'
import { useNavigate } from 'react-router-dom'

const RandomPoster = ({ value, plateform }) => {

    const navigate = useNavigate()
    const showDetail = () => {
        navigate(`/detail/${plateform}/${value.id}`)
    }

    return (
        <div className='position-relative left-3 h-full group overflow-x-hidden'>
            {value && <>


                <img src={IMG_URL + value.poster_path} className='w-full h-full  object-cover object-center absolute  ' />


                <div className=' absolute z-20  gap-0  -translate-x-full top-1/2 group-hover:translate-x-3  duration-500 transition-all '>
                    <h3>{value.name}</h3>
                    <Rating voteAverage={value.vote_average} voteCount={value.vote_count} />
                    <button className='px-3 bg-warning rounded text-dark fw-bold py-2' onClick={showDetail}>More info</button>
                </div>
                <div className="absolute bg-gradient-to-r from-black to-transparent bg-opacity-35 h-full w-2/3"></div>
            </>
            }
        </div>
    )
}

export default RandomPoster