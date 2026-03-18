import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import { useDispatch, useSelector } from 'react-redux';

import { useEffect, useState } from 'react';
import Card from './Card';
import { selectUpcomingMovies } from '../Features/movie/movieSlice';
import apiRequests from '../Helper/api-requests';
import axios from '../Helper/axios';

const Row = ({ title, selector, action, plateform, genre }) => {
    const dispatch = useDispatch();
    const { data, status } = useSelector(genre ? selectUpcomingMovies : selector);

    const [genreVideo, setGenreVideo] = useState(null)
    const fetchGenreData = async (plateform, genreid) => {
        const response = await axios.get(apiRequests.getByGenres(plateform, genreid));

        setGenreVideo(response.data)
    }

    useEffect(() => {
        if (!genre) {

            dispatch(action())
        }
    }, [genre])

    useEffect(() => {
        if (genre) {
            fetchGenreData(plateform, genre.id)
        }
    }, [genre])
    return (
        <div>
            {
                genre ?
                    <div>
                        <h2 className='fw-bold'>{title}</h2>

                        <Swiper
                            // install Swiper modules
                            style={{
                                "--swiper-navigation-color": "grey",
                                "--swiper-navigation-size": "16px",
                            }}
                            modules={[Navigation, Pagination, Scrollbar, A11y]}
                            spaceBetween={30}

                            breakpoints={{
                                100: {
                                    width: 100,
                                    slidesPerView: 1,
                                    spaceBetween: 5,
                                },
                                370: {
                                    width: 370,
                                    slidesPerView: 2,
                                    spaceBetween: 10,
                                },
                                768: {
                                    width: 768,
                                    slidesPerView: 3,
                                },

                            }}
                            navigation
                            loop={true}


                        >
                            {
                                genreVideo?.results.map((value) => (

                                    <SwiperSlide key={value.id} >
                                        <Card value={value} plateform={plateform} />
                                    </SwiperSlide>
                                ))

                            }
                        </Swiper>
                    </div>
                    :



                    <div>

                        {status === "loading" ?
                            <></> :
                            status === "success" &&
                            <>
                                <h2 className='fw-bold'>{title}</h2>

                                <Swiper
                                    // install Swiper modules
                                    style={{
                                        "--swiper-navigation-color": "grey",
                                        "--swiper-navigation-size": "16px",
                                    }}
                                    modules={[Navigation, Pagination, Scrollbar, A11y]}
                                    spaceBetween={30}

                                    breakpoints={{
                                        100: {
                                            width: 100,
                                            slidesPerView: 1,
                                            spaceBetween: 5,
                                        },
                                        370: {
                                            width: 370,
                                            slidesPerView: 2,
                                            spaceBetween: 10,
                                        },
                                        768: {
                                            width: 768,
                                            slidesPerView: 3,
                                        },

                                    }}
                                    navigation
                                    loop={true}


                                >
                                    {
                                        data.results.map((value) => (

                                            <SwiperSlide key={value.id} >
                                                <Card value={value} plateform={plateform} />
                                            </SwiperSlide>
                                        ))

                                    }
                                </Swiper>
                            </>
                        }
                    </div>
            }
        </div>
    )
}

export default Row