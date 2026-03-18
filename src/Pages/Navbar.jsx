import { Link, useNavigate } from "react-router-dom"
import logo from '../assets/logo.jpg'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faSearch } from "@fortawesome/free-solid-svg-icons"
import { useState } from "react"
import { useDispatch } from "react-redux"
import { searchQuery } from "../Features/common/commonSlice"

const Navbar = () => {

    const [searchBar, setSearchBar] = useState(false)
    const [selectoption, setSelectedOption] = useState("tv")
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handlesearch = () => {
        setSearchBar(!searchBar)
    }
    const handleSearchQuery = (e) => {
        const { value } = e.target;
        dispatch(searchQuery(value));
        if (value.length > 3) {
            navigate(`/search/${selectoption}`)
        }

    }
    const handleselected = (e) => {
        const { value } = e.target;
        setSelectedOption(value)
    }
    return (
        <div className=" flex h-20 items-center fixed-top top-0 bg-slate-950 bg-opacity-35 hover:bg-opacity-100  ">
            <div className="h-10 ps-3 flex gap-3 items-center justify-center ">
                <img src={logo} alt="logo" className="w-full rounded-circle h-full  " />
                <Link className="text-sm w-full p-2 rounded-xl cursor-pointer bg-blue-800 hover:bg-blue-500 text-white text-decoration-none border-opacity-0 " to={'/'}>PrimeVideo</Link>
            </div>
            <div className="ms-auto pe-5">
                <ul className="flex items-center gap-10 text-white ">
                    <Link className="text-decoration-none text-white text-xl  " to='/'>Home</Link>
                    <Link className="text-decoration-none text-white text-xl  " to='/browse/tv'>Tv Show</Link>
                    <Link className="text-decoration-none text-white text-xl  " to='/browse/movie'>Movie Show</Link>
                    <Link className="text-decoration-none text-white text-xl  " to='/browsebygenre/movie/28'>Categories</Link>
                    {
                        searchBar &&
                        <input type="text" name="search" id="search" className="rounded text-black padding-1" onChange={handleSearchQuery}></input>
                    }
                    <button onClick={handlesearch}><FontAwesomeIcon icon={faSearch} /></button>
                    <select className="text-white rounded-xl bg-transparent" onChange={handleselected}>
                        <option className="bg-dark">Tv</option>
                        <option className="bg-dark">movie</option>
                    </select>

                </ul>
            </div>


        </div>

    )
}
export default Navbar