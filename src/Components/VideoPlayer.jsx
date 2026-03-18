import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import { IMG_URL } from '../Helper/api-requests';


const VideoPlayer = ({ videoList, background }) => {
    const [trailer, setTrailer] = useState(null);
    const getTrailer = () => {
        const trailerObject = videoList.find((trailer) => (trailer.type === "Trailer"));
        setTrailer(trailerObject)
    }
    useEffect(() => {
        if (videoList.length > 0) {
            getTrailer()
        }
    }, [videoList])
    return (
        <div className="mb-3 ">
            {
                videoList.length === 0 ? <img className=' inline-block w-full h-full object-cover object-center ' src={IMG_URL + background} />
                    :
                    <iframe src={`https://www.youtube.com/embed/${trailer?.key}?mute=1&autoplay=1&rel=0`} className="w-full h-50 aspect-video" title={trailer?.name} allowFullScreen></iframe>

            }
        </div>
    )
}

export default VideoPlayer