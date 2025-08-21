import React from 'react'
import movies from './movies'
import MovieCard from './MovieCard'

const MovieList = ({film}) => {
  return (
    <div className='list'>
        {movies.filter(el=>el.name.toLocaleLowerCase().includes(film.toLocaleLowerCase())).map(el=><MovieCard el={el} />)}
    </div>
  )
}

export default MovieList