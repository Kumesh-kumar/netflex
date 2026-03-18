import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchArivingToday, fetchnetflixOriginals, fetchonTheAir, fetchpopularShows, fetchtopRatedShows, selectArivingToday, selectnetflixOriginals, selectOntheAir, selectPopularShows, selectTopRatedShows } from '../Features/tv/tvslice';
import Header from '../Components/Header';
import Row from '../Components/Row';
import { fetchNowPlayingMovies, fetchPopularMovies, fetchTopRatedMovies, fetchUpcomingMovies, selectNowPlayingMovies, selectPopularMovies, selectTopRatedMovies, selectUpcomingMovies } from '../Features/movie/movieSlice';
import RandomPoster from '../Components/RandomPoster';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBackward } from '@fortawesome/free-solid-svg-icons/faBackward';
import { faForward } from '@fortawesome/free-solid-svg-icons';
import { plateforms } from '../Helper/api-requests';

const HomeScreen = () => {
    const dispatch = useDispatch();
    const { status, data } = useSelector(selectnetflixOriginals);
    const [plateform, setPlateform] = useState("tv")
    const [page, setPage] = useState(1)

    const handleNext = () => {
        setPage(page + 1)
        console.log(page)
        dispatch(fetchUpcomingMovies(page + 1))
        dispatch(fetchNowPlayingMovies(page + 1))
        dispatch(fetchPopularMovies(page + 1))
        dispatch(fetchTopRatedMovies(page + 1))
        dispatch(fetchArivingToday(page + 1))
        dispatch(fetchonTheAir(page + 1))
        dispatch(fetchtopRatedShows(page + 1))
        dispatch(fetchpopularShows(page + 1))
    }
    const handlePrevious = () => {
        if (page >= 1) {
            setPage(page - 1)
            console.log(page)
            dispatch(fetchUpcomingMovies(page - 1))
            dispatch(fetchNowPlayingMovies(page - 1))
            dispatch(fetchPopularMovies(page - 1))
            dispatch(fetchTopRatedMovies(page - 1))
            dispatch(fetchArivingToday(page - 1))
            dispatch(fetchonTheAir(page - 1))
            dispatch(fetchtopRatedShows(page - 1))
            dispatch(fetchpopularShows(page - 1))
        }

    }
    useEffect(() => {
        dispatch(fetchnetflixOriginals())
    }, [])
    return (
        <div>
            {
                status === "loading" ?
                    <div className='h-96 w-full d-flex justify-content-center align-items-center'>
                        <div className="spinner-border text-primary" role="status">
                            <span className="sr-only">Loading...</span>
                        </div>
                    </div> :
                    <Header video={data?.results[Math.floor(Math.random() * data.results.length)]} plateform={plateform} />
            }

            <div className=' flex flex-col gap-8 p-3'>

                <Row plateform={plateforms.tv} action={fetchnetflixOriginals} selector={selectnetflixOriginals} title={"Today Ariving"} />

                <Row plateform={plateforms.movie} action={fetchUpcomingMovies} selector={selectUpcomingMovies} title={"Today's top picks for you"} />

                <div className='row'>
                    <div className='col-lg-3 col-12 col-md-3 '>
                        <RandomPoster value={data?.results[Math.floor(Math.random() * data.results.length)]} plateform={plateform} />
                    </div>
                    <div className='col-lg-8 col-md-8 col-12 ps-3 position-relative top-6 d-flex flex-column gap-4'>
                        <Row plateform={plateforms.movie} action={fetchNowPlayingMovies} selector={selectNowPlayingMovies} title={"Now Playing  Shows"} />
                        <Row plateform={plateforms.movie} action={fetchPopularMovies} selector={selectPopularMovies} title={"Popular Movies"} />

                    </div>
                </div>
                <Row plateform={plateforms.movie} action={fetchTopRatedMovies} selector={selectTopRatedMovies} title={"Top Movies"} />



                <div className='flex flex-col gap-8' >


                    <Row plateform={plateforms.tv} action={fetchpopularShows} selector={selectPopularShows} title={"Popular shows"} />
                    <div className='row'>
                        <div className='col-lg-8 col-md-8 w-full col-12 ps-3 position-relative top-6 d-flex flex-column gap-4'>

                            <Row plateform={plateforms.tv} action={fetchonTheAir} selector={selectOntheAir} title={"Latest shows"} />
                            <Row plateform={plateforms.tv} action={fetchtopRatedShows} selector={selectTopRatedShows} title={"Top shows"} />
                        </div>
                        <div className='col-lg-3 col-12 col-md-3'>
                            <RandomPoster value={data?.results[Math.floor(Math.random() * data.results.length)]} plateform={plateform} />
                        </div>
                    </div>
                    <Row plateform={plateforms.tv} action={fetchArivingToday} selector={selectArivingToday} title={"Ariving today shows"} />
                </div>
            </div>
            <div className='py-3 flex justify-center items-center gap-11'>
                <button className='bg-primary px-4 py-2' onClick={handlePrevious} disabled={page === 1}><FontAwesomeIcon icon={faBackward} /></button>
                <p className='relative top-2'>{page}</p>
                <button className='bg-primary px-4 py-2' onClick={handleNext}><FontAwesomeIcon icon={faForward} /> </button>
            </div>
        </div>
    )
}

export default HomeScreen