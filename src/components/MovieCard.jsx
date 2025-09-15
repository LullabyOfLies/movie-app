import React from 'react'

const MovieCard = ({ movie: { id, title, vote_average, poster_path, release_date, original_language } }) => {
    return (
        <div className="movie-card cursor-pointer transform transition-transform duration-300 scale-100 xl:hover:scale-110">
            <img src={poster_path ? `https://image.tmdb.org/t/p/w500${poster_path}` : "/no-poster.png"} alt={title} />

            <div className="mt-4">
                <h3>{title}</h3>
            </div>

            <div className="content">
                <div className="rating">
                    <img src="star.svg" alt="star-icon" />
                    <p className="text-white">{vote_average ? vote_average.toFixed(1):'NA'}</p>
                </div>

                <span>•</span>

                <p className="lang">{original_language}</p>
                <span>•</span>

                <p className="year">{release_date ? release_date.split('-')[0] : 'NA'}</p>
            </div>
        </div>
        
    )
}

export default MovieCard