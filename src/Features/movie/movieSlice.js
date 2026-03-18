import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "../../Helper/axios"
import apiRequests, { endpoints, plateforms } from "../../Helper/api-requests"


const initialState = {
    UpcomingMovies: {
        status: "idle",
        data: null,
        error: null
    },
    nowPlaying: {
        status: "idle",
        data: null,
        error: null
    },
    popular: {
        status: "idle",
        data: null,
        error: null
    },
    topRated: {
        status: "idle",
        data: null,
        error: null
    }
}
export const fetchUpcomingMovies = createAsyncThunk(
    "movie/fetchUpcomingMovies",// This is the action type prefix. Redux Toolkit automatically creates these action types:
    async (page = 2) => {   //This is the payload creator function.
        const response = await axios.get(apiRequests.getshows(plateforms.movie, endpoints.upcoming, page))
        return response.data
    }
)
export const fetchNowPlayingMovies = createAsyncThunk(
    "movie/fetchNowPlayingMovies",
    async (page = 1) => {
        const response = await axios.get(apiRequests.getshows(plateforms.movie, endpoints.nowPlaying, page))
        return response.data
    }
)
export const fetchPopularMovies = createAsyncThunk(
    "movie/fetchPopularMovies",
    async (page = 1) => {
        const response = await axios.get(apiRequests.getshows(plateforms.movie, endpoints.popular, page))
        return response.data
    }
)
export const fetchTopRatedMovies = createAsyncThunk(
    "movie/fetchTopRatedMovies",
    async (page = 1) => {
        const response = await axios.get(apiRequests.getshows(plateforms.movie, endpoints.toprated, page))
        return response.data
    }
)


export const movieSlice = createSlice({
    name: "movie",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchUpcomingMovies.pending, (state) => {
                state.UpcomingMovies.status = "loading";
            })
            .addCase(fetchUpcomingMovies.fulfilled, (state, action) => {
                state.UpcomingMovies.status = "success";
                state.UpcomingMovies.data = action.payload;
            })
            .addCase(fetchUpcomingMovies.rejected, (state, action) => {
                state.UpcomingMovies.status = "failed";
                state.UpcomingMovies.error = action.error;
            })
            .addCase(fetchNowPlayingMovies.pending, (state) => {
                state.nowPlaying.status = "loading";
            })
            .addCase(fetchNowPlayingMovies.fulfilled, (state, action) => {
                state.nowPlaying.status = "success";
                state.nowPlaying.data = action.payload;
            })
            .addCase(fetchNowPlayingMovies.rejected, (state, action) => {
                state.nowPlaying.status = "failed";
                state.nowPlaying.error = action.error;
            })
            .addCase(fetchPopularMovies.pending, (state) => {
                state.popular.status = "loading";
            })
            .addCase(fetchPopularMovies.fulfilled, (state, action) => {
                state.popular.status = "success";
                state.popular.data = action.payload;
            })
            .addCase(fetchPopularMovies.rejected, (state, action) => {
                state.popular.status = "failed";
                state.popular.error = action.error;
            })
            .addCase(fetchTopRatedMovies.pending, (state) => {
                state.topRated.status = "loading";
            })
            .addCase(fetchTopRatedMovies.fulfilled, (state, action) => {
                state.topRated.status = "success";
                state.topRated.data = action.payload;
            })
            .addCase(fetchTopRatedMovies.rejected, (state, action) => {
                state.topRated.status = "failed";
                state.topRated.error = action.error;
            })
    }
})
export const selectTopRatedMovies = (state) => state.movie.topRated;
export const selectPopularMovies = (state) => state.movie.popular;
export const selectNowPlayingMovies = (state) => state.movie.nowPlaying;
export const selectUpcomingMovies = (state) => state.movie.UpcomingMovies;
export default movieSlice.reducer