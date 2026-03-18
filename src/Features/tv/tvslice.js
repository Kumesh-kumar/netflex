import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "../../Helper/axios"
import apiRequests, { endpoints, plateforms } from "../../Helper/api-requests"

const initialState = {
    netflixOriginals: {
        status: "idle",
        data: null,
        error: null
    },
    arivingtoday: {
        status: "idle",
        data: null,
        error: null
    },
    ontheair: {
        status: "idle",
        data: null,
        error: null
    },
    popularshows: {
        status: "idle",
        data: null,
        error: null
    },
    topratedShows: {
        status: "idle",
        data: null,
        error: null
    }
}


export const fetchnetflixOriginals = createAsyncThunk(
    "tv/fetchnetflixOriginals",
    async () => {

        const response = await axios.get(apiRequests.getNetflixOrignals);
        return response.data;
    }
)


export const fetchArivingToday = createAsyncThunk(
    "tv/fetchArivingToday",
    async (page = 1) => {

        const response = await axios.get(apiRequests.getshows(plateforms.tv, endpoints.airingtoday, page));
        return response.data;
    }
)

export const fetchonTheAir = createAsyncThunk(
    "tv/fetchonTheAir",
    async (page = 3) => {

        const response = await axios.get(apiRequests.getshows(plateforms.tv, endpoints.ontheair, page));
        return response.data;
    }
)

export const fetchpopularShows = createAsyncThunk(
    "tv/fetchpopularShows",
    async (page = 2) => {

        const response = await axios.get(apiRequests.getshows(plateforms.tv, endpoints.popular, page));
        return response.data;
    }
)

export const fetchtopRatedShows = createAsyncThunk(
    "tv/fetchtopRatedShows",
    async (page = 2) => {

        const response = await axios.get(apiRequests.getshows(plateforms.tv, endpoints.toprated, page));
        return response.data;
    }
)


export const tvSlice = createSlice({

    name: "tv",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchnetflixOriginals.pending, (state, action) => {
                state.netflixOriginals.status = "loading"
            })
            .addCase(fetchnetflixOriginals.fulfilled, (state, action) => {
                state.netflixOriginals.status = "success"
                state.netflixOriginals.data = action.payload;
            })
            .addCase(fetchnetflixOriginals.rejected, (state, action) => {
                state.netflixOriginals.status = "failed"
                state.netflixOriginals.error = action.error
            })
            .addCase(fetchArivingToday.pending, (state, action) => {
                state.arivingtoday.status = "loading"
            })
            .addCase(fetchArivingToday.fulfilled, (state, action) => {
                state.arivingtoday.status = "success"
                state.arivingtoday.data = action.payload;
            })
            .addCase(fetchArivingToday.rejected, (state, action) => {
                state.arivingtoday.status = "failed"
                state.arivingtoday.error = action.error
            })
            .addCase(fetchonTheAir.pending, (state, action) => {
                state.ontheair.status = "loading"
            })
            .addCase(fetchonTheAir.fulfilled, (state, action) => {
                state.ontheair.status = "success"
                state.ontheair.data = action.payload;
            })
            .addCase(fetchonTheAir.rejected, (state, action) => {
                state.ontheair.status = "failed"
                state.ontheair.error = action.error
            })
            .addCase(fetchpopularShows.pending, (state, action) => {
                state.popularshows.status = "loading"
            })
            .addCase(fetchpopularShows.fulfilled, (state, action) => {
                state.popularshows.status = "success"
                state.popularshows.data = action.payload;
            })
            .addCase(fetchpopularShows.rejected, (state, action) => {
                state.popularshows.status = "failed"
                state.popularshows.error = action.error
            })
            .addCase(fetchtopRatedShows.pending, (state, action) => {
                state.topratedShows.status = "loading"
            })
            .addCase(fetchtopRatedShows.fulfilled, (state, action) => {
                state.topratedShows.status = "success"
                state.topratedShows.data = action.payload;
            })
            .addCase(fetchtopRatedShows.rejected, (state, action) => {
                state.topratedShows.status = "failed"
                state.topratedShows.error = action.error
            })
    }

})
export const selectArivingToday = (state) => state.tv.arivingtoday;
export const selectOntheAir = (state) => state.tv.ontheair;
export const selectPopularShows = (state) => state.tv.popularshows;
export const selectTopRatedShows = (state) => state.tv.topratedShows;
export const selectnetflixOriginals = (state) => state.tv.netflixOriginals

export default tvSlice.reducer

