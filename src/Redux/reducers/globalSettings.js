import { createSlice } from '@reduxjs/toolkit';

const globalSettingsSlicer = createSlice({
    name: 'globalSettingsSlicer',
    initialState: {
        theme: "light",
        textSettings: {
            color: 'black',
            size: "small",
            bold: false
        }
    },
    reducers: {
        setTheme(state, action) {
            state.theme = action.payload
            localStorage.setItem('theme', action.payload)
        },
        setTextColor(state, action) {
            state.textSettings.color = action.payload
            localStorage.setItem('textColor', action.payload)
        },
        setTextSize(state, action) {
            state.textSettings.size = action.payload
            localStorage.setItem('textSize', action.payload)
        },
        toggleBold(state, action) {
            state.textSettings.bold = action.payload
            localStorage.setItem("textBold", action.payload)
        }
    }
})

export const {setTheme ,setTextColor, setTextSize, toggleBold} = globalSettingsSlicer.actions

export default globalSettingsSlicer.reducer