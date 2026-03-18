import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "../../Helper/axios"

import apiRequests from "../../Helper/api-requests"

const initialState = {
    headerDetails: {
        status: "idle",
        data: null,
        error: null
    },
    QueryString: ""
}

export const fetchheaderDetails = createAsyncThunk(
    "common/fetchheaderDetails",
    async (params) => {

        const response = await axios.get(apiRequests.getDetails(params.plateform, params.id))
        return response.data
    }
)
export const commonSlice = createSlice({
    name: "common",
    initialState,
    reducers: {
        searchQuery: (state, action) => {
            state.QueryString = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchheaderDetails.pending, (state) => {
                state.headerDetails.status = "loading";
            })
            .addCase(fetchheaderDetails.fulfilled, (state, action) => {
                state.headerDetails.status = "success";
                state.headerDetails.data = action.payload;
            })
            .addCase(fetchheaderDetails.rejected, (state, action) => {
                state.headerDetails.status = "failed";
                state.headerDetails.error = action.error
            })
    }
})

export const { searchQuery } = commonSlice.actions
export const selectQueryString = (state) => state.common.QueryString

export const selectHeaderDetails = (state) => state.common.headerDetails
export default commonSlice.reducer