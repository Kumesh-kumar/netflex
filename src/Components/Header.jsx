import React, { useEffect, useState } from 'react'
import { IMG_URL } from '../Helper/api-requests'
import Genrelink from './Genrelink'
import Rating from './Rating'
import { useDispatch, useSelector } from 'react-redux'
import { fetchheaderDetails, selectHeaderDetails } from '../Features/common/commonSlice'
import VideoPlayer from './VideoPlayer'
import { truncateText } from '../Helper'
import { useNavigate } from 'react-router-dom'

const Header = ({ video, plateform }) => {
    const dispatch = useDispatch()

    const { data, status } = useSelector(selectHeaderDetails);
    const [videoPlayer, setvideoPlayer] = useState(false);
    const navigate = useNavigate()

    const handlePlay = () => {
        setvideoPlayer(true)

    }
    const handleCloser = () => {
        setvideoPlayer(false)
    }

    const showDetails = () => {
        navigate(`/detail/${plateform}/${video?.id}`)
    }

    useEffect(() => {
        if (video) {
            dispatch(fetchheaderDetails({ plateform: plateform, id: video.id }))
        }
    }, [video])
    return (
        <>
            {
                videoPlayer ?
                    <div className='h-50 position-relative' style={{ top: '14px' }}>
                        <div className='d-flex pe-3 position-relative top-14'>
                            <button className='bg-danger px-4 py-3 ms-auto ' onClick={handleCloser}>X</button>
                        </div>

                        <VideoPlayer videoList={data?.videos.results} background={data.backdrop_path} />

                    </div>
                    :
                    <>
                        {status === "loading" ?
                            <div>

                            </div>
                            : status === "success" ?
                                <div className='h-screen w-full relative'>

                                    <img className='absolute inline-block w-full h-full object-cover object-center ' src={IMG_URL + data.backdrop_path} alt={data.name} />
                                    <div className='absolute   top-1/2 -translate-y-1/4 text-white  z-20  max-w-2xl ps-sm-2'>
                                        <h1 className='text-3xl  sm:text-4xl  lg:text-6xl xl:text-7xl font-bold mb-3'>{data.title || data.name}</h1>
                                        <h3 className='text-orange-400 text-sm sm:text-lg md:text-xl xl:text-2xl  italic mb-3x'>{data.tagline}</h3>
                                        <p className='text-xl mb-md-4'>{truncateText(data.overview, 100)}</p>
                                        <Genrelink genres={data.genres} plateform={plateform} />
                                        <div className="py-md-3">

                                            <Rating voteAverage={data.vote_average} voteCount={data.vote_count} />
                                        </div>

                                        <div className='mt-md-4 flex items-center gap-10'>
                                            <button className='bg-red-600 text-white rounded-md sm:min-w-40  px-3 py-2 font-bold text-sm sm:text-lg md:text-xl xl:text-2xl hover:text-slate-950' onClick={handlePlay}>Play</button>
                                            <button className='bg-green-600 text-white rounded-md sm:min-w-40  px-3 py-2 font-bold text-sm sm:text-lg md:text-xl xl:text-2xl hover:text-slate-950  ' onClick={showDetails}>More Info</button>
                                        </div>
                                    </div>

                                    <div className='h-full w-full max-w-4xl absolute left-0 top-0 z-10 bg-gradient-to-r from-slate-950 to-transparent opacity-70'> </div>
                                </div> :
                                <div></div>
                        }
                    </>
            }
        </>
    )
}

export default Header