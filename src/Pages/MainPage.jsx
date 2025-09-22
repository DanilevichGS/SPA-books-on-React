import { useSelector } from "react-redux"
import BookCard from "../Components/Card/BookCard"
import "../Components/Card/book-card.css"
import { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"
import useDebounce from "../Components/Hooks/useDebounce"
import Select from 'react-select';
import Switch from "../Components/Switchs/Switch"
import MultiRangeSlider from "multi-range-slider-react";



const MainPage = () => {
    const {loading, data: books, error} = useSelector(state => state.books)
    const {theme, textSettings} = useSelector(state => state.globalSettings)
    const {favorite} = useSelector(state => state.favorite)

    const years = useMemo(() => new Set(books?.map(b => b.year)), [books]);
    const minYear = Math.min(...years)
    const maxYear = Math.max(...years)

    const allAuthor = useMemo(() => new Set(books?.map(b => b.author)), [books])

    const [searchParams, setSearchParams] = useSearchParams()

    const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || "")
    const debounceQuery = useDebounce(searchQuery, 500)

    const [selectedAuthors, setSelectedAuthor] = useState(searchParams.getAll('author') || [])
    const [yearMin, setYearMin] = useState(searchParams.get("yearMin") || minYear)
    const [yearMax, setYearMax] = useState(searchParams.get("yearMax") || maxYear)
    const [onlyFavorites, setOnlyFavorites] = useState(searchParams.get('favorites') === 'true')

    const handleYearInput = (e) => {
        setYearMin(e.minValue);
        setYearMax(e.maxValue);
    };

    const handleClick  = () => {
        setOnlyFavorites(false)
        setYearMin(minYear)
        setYearMax(maxYear)
        setSearchQuery('')
        setSelectedAuthor([])
    }

    useEffect(() => {
        const params = new URLSearchParams()
        if (searchQuery) params.set('search', searchQuery)
        selectedAuthors.forEach(author => params.append('author', author))
        params.set('yearMin', yearMin)
        params.set('yearMax', yearMax)
        if (onlyFavorites) params.set('favorites', 'true')
        setSearchParams(params)
        console.log(selectedAuthors)
    }, [searchQuery, selectedAuthors, yearMin, yearMax, onlyFavorites, setSearchParams])

    const filterBooks = useMemo(() => {
        return books?.
            filter(b => (debounceQuery.length === 0 ? true :
                b.title.toLowerCase().includes(debounceQuery.toLowerCase()) ||
                b.author.toLowerCase().includes(debounceQuery.toLowerCase())
            )).
            filter(b => selectedAuthors.length === 0 || selectedAuthors.includes(b.author)).
            filter(b => b.year >= yearMin && b.year <= yearMax).
            filter(b => !onlyFavorites || favorite.includes(b.id))
    }, [books, debounceQuery, selectedAuthors, yearMin, yearMax, onlyFavorites, favorite])


    if (loading) {
        <div>
            Идет загрузка
        </div>
    }

    if(error) {
        return(
            <div>
                Что-то пошло не так
            </div>
        )
    }

    return(
        <>
            <div className="books-obertka">
                <div className="search">
                    <input 
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        placeholder="Поиск по названию или автору"
                    />
                    <Select
                        defaultValue={selectedAuthors}
                        isMulti={true}
                        onChange={e => setSelectedAuthor(e.map(i => i.value))}
                        options={[...allAuthor].map(options => ({
                            value: options,
                            label: options
                        }))}
                    />
                    <MultiRangeSlider
                        min={minYear}
                        max={maxYear}
                        step={1}
                        minValue={yearMin}
                        maxValue={yearMax}
                        ruler={false}
                        onInput={(e) => {
                            handleYearInput(e);
                        }}
                    />
                    <div className={"flex " + textSettings.size}>
                        <Switch 
                            onChange={e => setOnlyFavorites(e.target.checked)}
                            value={onlyFavorites}
                        />
                        Только избранное
                    </div>
                    <div>
                        <button onClick={handleClick}>Сбросить фильтры</button>
                    </div>
                </div>
                <div className="book-block">
                    {filterBooks?.
                    map(item => (
                        <BookCard 
                            key={item.id}
                            book={item}
                            style={theme}
                            textSettings={textSettings}
                        />
                    ))}
                </div>
            </div>
        </>
    )
}

export default MainPage