import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from "../Helper/axios"
import apiRequest, { IMG_URL } from '../Helper/api-requests'
import Card from '../Components/Card'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSpinner } from '@fortawesome/free-solid-svg-icons'
import Rating from '../Components/Rating'

const BrowseByGenre = () => {
    const { plateform, id } = useParams()
    const [videosByGenre, setVideosByGenre] = useState(null)

    const [genresList, setGenresList] = useState(null);
    const [currentPlateform, setCurrentPlateform] = useState(null)

    const fetchVideoByGenre = async (plateform, id) => {
        try {

            const response = await axios.get(apiRequest.getByGenres(plateform, id))
            setVideosByGenre(response.data)
        } catch (error) {
            console.log(error)
        }
    }

    const handlePlateform = (e) => {
        let { value } = e.target;
        fetchGenresList(value)
        setCurrentPlateform(value)
    }

    const fetchGenresList = async (plateform) => {
        try {

            const response = await axios.get(apiRequest.getGenres(plateform))
            setGenresList(response.data.genres);
        }
        catch {
            console.log(error);

        }

    }
    const handleGenres = (e) => {
        const { value } = e.target;
        //navigate('/browsebygenre/currentPlateform/value')
        fetchVideoByGenre(currentPlateform, value)

    }

    useEffect(() => {
        if (plateform && id) {
            fetchVideoByGenre(plateform, id)
            setCurrentPlateform(plateform);
            fetchGenresList(plateform);

        }
    }, [plateform, id])
    return (
        <div className='mt-12 py-6 px-4'>
            <div className='mb-6 flex justify-end gap-3 text-slate-900'>
                <p className='text-white'>Filters By: </p>
                <select defaultValue={plateform} className='py-1 px-2 rounded' onChange={handlePlateform}>
                    <option value='tv'>Tv</option>
                    <option value='movie'>Movie</option>
                </select>

                <select className='py-1 px-2 rounded' onChange={handleGenres}>

                    {
                        genresList?.map((genre) => (

                            <option key={genre.id} value={genre.id}>{genre.name}</option>
                        ))
                    }
                </select>

            </div>
            <div className='grid gap-4 grid-cols-5' >
                {
                    videosByGenre ?
                        <>
                            {
                                videosByGenre.results.map((value, index) => (
                                    <div key={value.id}>
                                        <Card value={value} plateform={plateform} />
                                    </div>
                                ))
                            }
                        </>
                        :
                        <div className='w-full h-52 flex justify-center items-center align-middle'>
                            <FontAwesomeIcon className='animate-spin' icon={faSpinner} />
                        </div>
                }
            </div>

        </div>
    )
}

export default BrowseByGenre