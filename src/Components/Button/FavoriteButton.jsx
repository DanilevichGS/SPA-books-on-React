import { useDispatch, useSelector } from "react-redux"
import {addFavorite, deleteFavorite} from "../../Redux/reducers/favoriteSlicer"
import "./favorite-button.css"


const FavoriteButton = ({id}) => {
    const {favorite} = useSelector(state => state.favorite)
    const dispatch = useDispatch()

    const addInFavorite = () => {
        dispatch(addFavorite(id))
    }

    const deleteFromFavorite = () => {
        dispatch(deleteFavorite(id))
    }


    return(
        <>
           {!favorite?.includes(id) ? <button className={"favorite-button"} onClick={addInFavorite}>Избранное</button> : <button className={"activ-button favorite-button"} onClick={deleteFromFavorite}>Избранное</button>}
        </>
    )
}


export default FavoriteButton