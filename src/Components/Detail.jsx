import axios from '../Helper/axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import apiRequests, { IMG_URL } from '../Helper/api-requests';
import VideoPlayer from './VideoPlayer';
import GenreLinks from './Genrelink';
import Rating from './Rating';
import Card from './Card';
const Detail = () => {
    const { plateform, id } = useParams();
    const [detailedData, setDetailedData] = useState(null);

    const fetchDetailedData = async (plateform, id) => {
        try {
            const response = await axios.get(apiRequests.getDetails(plateform, id))

            setDetailedData(response.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        if (plateform && id) {
            fetchDetailedData(plateform, id)

        }
    }, [plateform, id])

    return (
        <>
            {
                detailedData &&
                <>
                    <VideoPlayer videoList={detailedData.videos.results} background={detailedData.backdrop_path} />

                    <div className='row'>
                        <div className='col-md-4 '>
                            <img src={IMG_URL + detailedData.poster_path} alt={detailedData.name} />
                        </div>
                        <div className='col-md-7 p-2'>
                            <h2 className='font-bold text-orange-400'>{detailedData.title || detailedData.name || detailedData.original_title}</h2>
                            <p>{detailedData.release_date || detailedData.first_air_date || detailedData.last_air_date}</p>
                            <p>{detailedData.runtime ? detailedData.runtime + " min." : `3 hrs.`}</p>
                            <p>{detailedData.overview}</p>
                            <GenreLinks genres={detailedData.genres} plateform={plateform} />
                            <div className="py-md-3">

                                <Rating voteAverage={detailedData.vote_average} voteCount={detailedData.vote_count} />
                            </div>
                            <div>
                                {
                                    detailedData.credits.cast.map((cast, index) => (
                                        index < 6 &&
                                        <div key={cast.id} className='flex gap-10 '>
                                            <img className='w-20 h-20 rounded-full py-1' src={IMG_URL + cast.profile_path} alt={cast.name} />
                                            <div className='flex flex-col gap-2 py-1'>
                                                <p>{cast.name}</p>
                                                <p>{cast.character}</p>
                                            </div>
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                    </div>



                </>
            }
        </>
    )
}

export default Detail