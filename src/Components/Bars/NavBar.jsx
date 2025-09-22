import { NavLink } from "react-router-dom";
import './nav-bar.css'
import { useDispatch, useSelector } from "react-redux";
import { useCallback, useEffect, useState } from "react";
import Switch from "../Switchs/Switch";
import { setTheme } from "../../Redux/reducers/globalSettings";


const NavBar = () => {
    const {favorite} = useSelector(state => state.favorite)
    const {theme} = useSelector(state => state.globalSettings)
    const [checked, setChecked] = useState(false)
    const dispatch = useDispatch()

    const handleChange = useCallback((evenet) => {
        setChecked(evenet.target.checked)
        if (!checked) {
            dispatch(setTheme("dark"))
        } else {
            dispatch(setTheme("light"))
        }
    }, [checked, dispatch])

    useEffect(() => {
        if (theme === "dark" && theme !== "") {setChecked(true)}
    }, [theme])



    return(
        <div className={`nav-bar ${theme}`}>
            <h3>Разработка SPA по книгам на React.js</h3>
            <div className="flex-gap">
                <NavLink 
                    className={({ isActive }) => (isActive ? 'active' : 'static') + " " + theme}
                    to="/" 
                > 
                Главная
                </NavLink>
                <NavLink 
                    className={({ isActive }) => (isActive ? 'active' : 'static') + " " + theme}
                    to="/settings" 
                > 
                Настройки
                </NavLink>
                <NavLink
                    className={({ isActive }) => (isActive ? 'active' : 'static') + " " + theme}
                    to="/favorite" 
                >
                    Избранное:{favorite.length}
                </NavLink>
            </div>
            <div className="flex-gap">
                <p>light</p>
                <Switch 
                    onChange={handleChange}
                    value={checked}
                />
                <p>dark</p>
            </div>
        </div>
)}

export default NavBar