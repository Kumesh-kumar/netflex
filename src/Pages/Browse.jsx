import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { fetchnetflixOriginals, selectnetflixOriginals } from '../Features/tv/tvslice'
import { fetchUpcomingMovies, selectUpcomingMovies } from '../Features/movie/movieSlice'
import axios from '../Helper/axios'
import apiRequests from '../Helper/api-requests'
import Header from '../Components/Header'
import Card from '../Components/Card'
import Row from '../Components/Row'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSpinner } from '@fortawesome/free-solid-svg-icons'

export const Browse = () => {
    const { plateform } = useParams()
    const { data, status } = useSelector(plateform === "tv" ? selectnetflixOriginals : selectUpcomingMovies)
    const dispatch = useDispatch();
    const [genreData, setGenreData] = useState(null);
    const fetchGenreData = async (plateform) => {
        const response = await axios.get(apiRequests.getGenres(plateform));
        // console.log(response.data)
        setGenreData(response.data.genres)
    }
    useEffect(() => {
        if (plateform === "tv") {
            dispatch(fetchnetflixOriginals())
        } else {
            dispatch(fetchUpcomingMovies())
        }
        if (plateform) {
            fetchGenreData(plateform)
        }
    }, [plateform])
    return (
        <>


            {status === "loading" ?
                <div className='text-zinc-100 h-40 w-full flex text-2xl justify-center  items-center'>
                    <FontAwesomeIcon className='animate-spin' icon={faSpinner} />
                </div>
                : status === "success" ?
                    <Header video={data?.results[Math.floor(Math.random() * data.results.length)]} plateform={plateform} />
                    : ""
            }


            <div className='px-5 py-10'>
                {genreData &&
                    genreData.map((genre, index) => (

                        <Row key={genre.id} title={genreData[index]?.name} genre={genreData[index]} plateform={plateform} />
                    ))
                }
            </div>

        </>
    )
}
