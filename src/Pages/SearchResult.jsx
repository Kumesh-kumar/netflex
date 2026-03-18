import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { selectQueryString } from '../Features/common/commonSlice'
import axios from '../Helper/axios'
import apiRequests from '../Helper/api-requests'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSpinner } from '@fortawesome/free-solid-svg-icons'
import Card from '../Components/Card'

const SearchResult = () => {
    const { plateform } = useParams()
    const [searchedData, setSearchedData] = useState(null)

    const query = useSelector(selectQueryString)

    const fetchQueryData = async (plateform, query) => {
        try {
            const response = await axios.get(apiRequests.getByQuery(plateform, query))
            setSearchedData(response.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        if (query) {
            fetchQueryData(plateform, query)

        }
    }, [query])

    return (
        <div className='relative top-20'>

            <div className='text-white font-bold p-3'><p>Searched Data:{query}</p></div>
            <div className='grid gap-4 grid-cols-5 ' >
                {
                    searchedData ?
                        <>
                            {
                                searchedData.results.map((value, index) => (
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

export default SearchResult