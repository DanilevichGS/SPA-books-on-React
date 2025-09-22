import { Outlet } from "react-router-dom"
import NavBar from "../Components/Bars/NavBar"
import {useEffect} from "react";
import { useDispatch, useSelector } from "react-redux"
import { fetchBookData } from "../Redux/reducers/bookSlicer"
import {setTheme, setTextColor, setTextSize, toggleBold} from '../Redux/reducers/globalSettings'




const MainLayot = () => {
    const {theme} = useSelector(state => state.globalSettings)
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(fetchBookData());
        if (localStorage.getItem('theme') !== null) {dispatch(setTheme(localStorage.getItem('theme')))}
        if (localStorage.getItem('textColor') !== null) {dispatch(setTextColor(localStorage.getItem('textColor')))}
        if (localStorage.getItem('textSize') !== null) {dispatch(setTextSize(localStorage.getItem('textSize')))}
        if (localStorage.getItem('textBold') !== null ) {dispatch(toggleBold(localStorage.getItem("textBold")))}
    }, [])

    return(
        <>
            <div className={"main-wrapper-" + theme}>
                <div className="main-wrapper-max-width">
                    <NavBar/>
                    <Outlet/>
                </div>
            </div>
        </>
    )
}

export default MainLayot