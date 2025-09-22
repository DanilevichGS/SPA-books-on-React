import { createSlice } from '@reduxjs/toolkit';

const favoriteSlicer = createSlice({
    name: 'favoriteSlicer',
    initialState: {
        favorite: []
    },
    reducers: {
        addFavorite(state, action) {
            state.favorite.push(action.payload)
        },
        deleteFavorite(state, action) {
            state.favorite = state.favorite.filter((number) => number !== action.payload)
        },
        deleteAllFavorite(state) {
            state.favorite = []
        }
    }
})

export const {addFavorite, deleteFavorite, deleteAllFavorite} = favoriteSlicer.actions

export default favoriteSlicer.reducer