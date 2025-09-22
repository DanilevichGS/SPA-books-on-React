import { useNavigate } from 'react-router-dom';
import FavoriteButton from '../Button/FavoriteButton';
import "./book-card.css"
import { memo } from 'react';

const BookCard = memo(function BookCard({book, style, textSettings}) {
    const navigate = useNavigate()
    const pushOnClik = () => {
        navigate("/book/" + book.id)
    }


    return (
        <div className={`book-card-${style} book-card ${textSettings.color} ${textSettings.size} ${textSettings.bold ? 'bold' : ''}`} >
            <img className={"book-card-" + style + " " + "book-img"} onClick={pushOnClik} src={book.cover} />
            <div className={"book-card-" + style + " " + "book-text"} >
                <div onClick={pushOnClik} className={"book-card-" + style}>
                    <h3 className='max-width'>{book.title}</h3>
                </div>
                <div onClick={pushOnClik} className={"book-card-" + style + " " + "book-description"}>
                    {book.description}
                </div>
                <div onClick={pushOnClik} className={"book-card-" + style + " " + "book-author"}>
                    <h2 className='max-width'>
                        {book.author}
                    </h2>
                </div>
                <div className={"book-card-" + style + " " + "flex-gap jus-con"}>
                     <FavoriteButton  
                        id={book.id}
                    />
                </div>
            </div>
        </div>
    )
}
)
export default BookCard