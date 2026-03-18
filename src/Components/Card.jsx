import React from 'react'
import { useNavigate } from 'react-router-dom'
import { IMG_URL } from '../Helper/api-requests'
import Rating from './Rating'

const Card = ({ value, plateform }) => {
    console.log(value)
    const navigate = useNavigate()
    const showDetails = () => {
        navigate(`/detail/${plateform}/${value.id}`)
    }
    return (
        <div className='relative overflow-hidden group cursor-pointer ' onClick={showDetails}>

            <img className=' inline-block w-full h-full object-cover object-center hover:scale-125 transition-all duration-300 cursor-pointer  ' src={IMG_URL + value.backdrop_path} alt={value.name} />
            {/* <div className=' absolute text-white  bottom-0 -translate-y-1/4 z-20  px-2  '>
            <p className='text-xl font-semibold   '>{value.title || value.name}</p>
        </div> */}
            <div className='absolute  w-full bg-gradient-to-r from-black z-10 to-transparent h-full  opacity-45 top-0  -translate-x-full group-hover:translate-x-0 transition-transform duration-300'></div>
            <div className='absolute p-3 flex flex-col justify-end h-full w-full -bottom-full translate-y-3/4 group-hover:-bottom-1/2 group-hover:-translate-y-1/3  left-0 transition-all duration-300 z-20  '>
                <h3 className='font-bold whitespace-nowrap text-ellipsis  w-11/12 md:text-base text-xs lg:text-lg'>{value.name || value.title || value.original_name || value.original_title}</h3>

                <Rating voteAverage={value.vote_average} voteCount={value.vote_count} />

            </div>
        </div>
    )
}

export default Card