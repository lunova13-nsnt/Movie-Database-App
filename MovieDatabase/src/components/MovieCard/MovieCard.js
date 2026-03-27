import { withRouter } from 'react-router-dom'
import './MovieCard.css'

const IMAGE_BASE = 'https://image.tmdb.org/t/p/w342'
const PLACEHOLDER = 'https://via.placeholder.com/342x513/1a1a26/f5c518?text=No+Image'

const MovieCard = ({ movie, history }) => {
  const { id, title, poster_path, vote_average } = movie
  const rating = vote_average ? vote_average.toFixed(1) : 'N/A'
  const ratingClass =
    vote_average >= 7
      ? 'rating-high'
      : vote_average >= 5
      ? 'rating-mid'
      : 'rating-low'

  const handleViewDetails = () => {
    history.push(`/movies/${id}`)
  }

  return (
    <div className="movie-card">
      <div className="movie-poster-wrap">
        <img
          src={poster_path ? `${IMAGE_BASE}${poster_path}` : PLACEHOLDER}
          alt={title}
          className="movie-poster"
          loading="lazy"
        />
        <div className="movie-overlay">
          <button className="view-details-btn" onClick={handleViewDetails}>
            View Details
          </button>
        </div>
        <div className={`rating-badge ${ratingClass}`}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          {rating}
        </div>
      </div>
      <div className="movie-info">
        <p className="movie-title" title={title}>{title}</p>
        <button className="view-details-link" onClick={handleViewDetails}>
          View Details
        </button>
      </div>
    </div>
  )
}

export default withRouter(MovieCard)