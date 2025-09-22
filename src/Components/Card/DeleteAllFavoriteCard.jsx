import { useDispatch } from 'react-redux'
import Swal from 'sweetalert2'
import { deleteAllFavorite } from '../../Redux/reducers/favoriteSlicer'


const DeleteAllFavoriteCard = () => {
    const dispatch = useDispatch()

    const handleClick = () => {
        Swal.fire({
            title: "Вы уверены?",
            text: "Востановить избранные после подтверждения нельзя!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "ДА, СДЕЛАТЬ!",
            cancelButtonText: "Неееет я передумал"
        }).then((result) => {
        if (result.isConfirmed) {
            dispatch(deleteAllFavorite())
            Swal.fire({
            title: "Удаленно!",
            text: "Ваши избранные удалены.",
            icon: "success"
            });
        }
        })
    }

    return(
        <div>
            <button onClick={handleClick}>Удалить все избранные</button>
        </div>
    )
}

export default DeleteAllFavoriteCard