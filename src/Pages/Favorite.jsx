import { useSelector } from "react-redux"
import BookCard from "../Components/Card/BookCard"
import DeleteAllFavoriteCard from "../Components/Card/DeleteAllFavoriteCard"


const Favorite = () => {
    const {data: books } = useSelector(state => state.books)
    const {favorite} = useSelector(state => state.favorite)
    const {theme, textSettings} = useSelector(state => state.globalSettings)

    return(
        <>
            <div className="books-obertka">
                <DeleteAllFavoriteCard/>
                <div className="book-block">
                    {favorite.map(bookId => (
                        <BookCard
                            key={bookId}
                            book={books?.[bookId]}
                            style={theme}
                            textSettings={textSettings}
                        />
                    ))}
                </div>
            </div>
        </>
    )
}

export default Favorite