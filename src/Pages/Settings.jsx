import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import {setTextSize, setTextColor, toggleBold} from "../Redux/reducers/globalSettings"
import DeleteAllFavoriteCard from "../Components/Card/DeleteAllFavoriteCard"


const Settings = () => {
    const {textSettings} = useSelector(state => state.globalSettings)

    const [globalTextSize, setGlobalTextSize] = useState(localStorage.getItem('textSize') ||textSettings.size)
    const [globalTextColor, setGlobalTextColor] = useState(localStorage.getItem('textColor') ||textSettings.color)
    const [boldChecked, setBoldChecked] = useState((localStorage.getItem('textBold') === "false" ? false : true )||textSettings.bold)

    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(setTextSize(globalTextSize))
        dispatch(setTextColor(globalTextColor))
        dispatch(toggleBold(boldChecked))
    }, [dispatch, globalTextSize, globalTextColor, boldChecked])

    
    return(
        <>
            <div className="books-obertka">
                <div className="books-obertka">
                    <form>
                        <div>
                            <input type="radio" value='small' checked={globalTextSize === "small"} onChange={e => setGlobalTextSize(e.target.value)}/>
                            Размер текста: small
                        </div>
                        <div>
                            <input type="radio" value='medium' checked={globalTextSize === "medium"} onChange={e => setGlobalTextSize(e.target.value)}/>
                            Размер текста: medium
                        </div>
                        <div>
                            <input type="radio" value='larg' checked={globalTextSize === "larg"} onChange={e => setGlobalTextSize(e.target.value)}/>
                            Размер текста: larg
                        </div>
                    </form>
                    <form>
                        <div>
                            <input type="radio" value='black' checked={globalTextColor === 'black'} onChange={e => setGlobalTextColor(e.target.value)}/>
                            Цвет текста: black
                        </div>
                        <div>
                            <input type="radio" value='blue' checked={globalTextColor === 'blue'} onChange={e => setGlobalTextColor(e.target.value)}/>
                            Цвет текста: blue
                        </div>
                        <div>
                            <input type="radio" value='gray' checked={globalTextColor === 'gray'} onChange={e => setGlobalTextColor(e.target.value)}/>
                            Цвет текста: gray
                        </div>
                    </form>
                    <div>
                        <input type="checkbox" checked={boldChecked} onChange={(e) => {setBoldChecked(e.target.checked)}}/>
                        Жирный текст
                    </div>
                    <div className={`${textSettings.color} ${textSettings.size} ${textSettings.bold ? 'bold' : ''}`}>
                        Пример текста
                    </div>
                </div>
                <DeleteAllFavoriteCard/>
            </div>
        </>
    )
}

export default Settings