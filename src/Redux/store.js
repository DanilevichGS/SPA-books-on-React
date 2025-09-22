import { configureStore } from "@reduxjs/toolkit";
import bookSliser from "./reducers/bookSlicer"
import favoriteSliser from "./reducers/favoriteSlicer"
import globalSettingsSlicer from './reducers/globalSettings'


const store = configureStore({
    reducer: {
        books: bookSliser,
        favorite: favoriteSliser,
        globalSettings: globalSettingsSlicer
    }
})

export default store