import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const fetchBookData = createAsyncThunk(
    'book/fetchBookData',
    async () => {
        const respons = await fetch("https://raw.githubusercontent.com/GodTNTO2/Json-book/refs/heads/main/json-books.json")
        const data = respons.json()
        return data
    }
)

const bookSlicer = createSlice({
    name: "book",
    initialState: {
        loading: true,
        data: null,
        error: null
    },
    reducers: {},
    extraReducers: (bilder) => {
        bilder
            .addCase(fetchBookData.fulfilled, (state, action) => {
                state.loading = false
                state.data = action.payload
            })
            .addCase(fetchBookData.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
    }
})

export {fetchBookData}
export default bookSlicer.reducer