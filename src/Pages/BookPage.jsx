import { useSelector } from "react-redux"
import { useNavigate, useParams } from "react-router-dom"
import FavoriteButton from "../Components/Button/FavoriteButton"
import "./book-page.css"


const BookPage = () => {
    const { data: book, error } = useSelector(state => state.books)
    const {id} = useParams()
    const {theme, textSettings} = useSelector(state => state.globalSettings)
    const navigate = useNavigate()

    const pushOnClik = () => {
        navigate("/")
    }
    
    if(error) {
        return(
            <div>
                Что-то пошло не так
            </div>
        )
    }

    return (
        <div className={"book-obertka" + " book-page-" + theme}>

            <div className="left-content">
                <div className="back" onClick={pushOnClik}>Назад</div>
                <img src={book?.[id].cover} />
                <div>
                    <FavoriteButton  
                        id={book?.[id].id}
                    />
                </div>
            </div>

            <div className="center-content">
                <h2>{book?.[id].title.toUpperCase()}</h2>
                <p>{book?.[id].age_rating}</p>
                <div>
                    <h3>Описание фильма:</h3>
                    <div className="book-full-description">{book?.[id].description}</div>
                </div>
                <div className="book-information">
                    <h3>О фильме</h3>
                    <div className="book-flex">
                        <h4>Год выпуска</h4>
                        <h5>{book?.[id].year}</h5>
                    </div>
                    <div className="book-gener book-flex">
                        <h4>Автор:</h4>
                        <h5>{book?.[id].author}</h5>
                    </div>
                    <div className="book-flex">
                        <h4>ISBN</h4>
                        <h5>{book?.[id].ISBN}</h5>
                    </div>
                </div>
                <div className={`book-main-text ${textSettings.color} ${textSettings.size} ${textSettings.bold ? 'bold' : ''}`}>
                    {book?.[id].text}
                </div>
            </div>
        </div>
    )
}
export default BookPage