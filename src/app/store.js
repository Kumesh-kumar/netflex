import { configureStore } from "@reduxjs/toolkit";
import tvReducer from '../Features/tv/tvslice'
import commonReducer from "../Features/common/commonSlice"
import movieReducer from "../Features/movie/movieSlice"

const store = configureStore({
    reducer: {
        tv: tvReducer,
        common: commonReducer,
        movie: movieReducer
    }
})

export default store