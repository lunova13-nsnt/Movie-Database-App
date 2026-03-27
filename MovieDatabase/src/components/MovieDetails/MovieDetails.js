import { Component } from 'react'
import API_KEY from '../../constants/apiKey'
import './MovieDetails.css'

const IMAGE_BASE_ORIG = 'https://image.tmdb.org/t/p/w780'
const IMAGE_BASE_SMALL = 'https://image.tmdb.org/t/p/w185'
const PLACEHOLDER_POSTER = 'https://via.placeholder.com/400x600/1a1a26/f5c518?text=No+Poster'
const PLACEHOLDER_CAST = 'https://via.placeholder.com/185x278/1a1a26/a09db8?text=No+Photo'

const STATUS = { LOADING: 'LOADING', SUCCESS: 'SUCCESS', FAILURE: 'FAILURE' }

class MovieDetails extends Component {
  state = {
    movie: null,
    cast: [],
    status: STATUS.LOADING,
  }

  componentDidMount() {
    const { id } = this.props.match.params
    this.fetchDetails(id)
  }

  fetchDetails = async id => {
    this.setState({ status: STATUS.LOADING })
    try {
      const [movieRes, castRes] = await Promise.all([
        fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`),
        fetch(`https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`),
      ])
      if (!movieRes.ok || !castRes.ok) throw new Error('Failed')
      const [movie, castData] = await Promise.all([movieRes.json(), castRes.json()])
      this.setState({ movie, cast: castData.cast.slice(0, 20), status: STATUS.SUCCESS })
    } catch {
      this.setState({ status: STATUS.FAILURE })
    }
  }

  formatRuntime = minutes => {
    if (!minutes) return 'N/A'
    const h = Math.floor(minutes / 60)
    const m = minutes % 60
    return h > 0 ? `${h}h ${m}m` : `${m}m`
  }

  render() {
    const { movie, cast, status } = this.state

    if (status === STATUS.LOADING) {
      return (
        <div className="loader-container">
          <div className="loader" />
        </div>
      )
    }

    if (status === STATUS.FAILURE) {
      return (
        <div className="error-container">
          <h2>Movie Not Found</h2>
          <p>We could not load the details for this movie.</p>
          <button className="retry-btn" onClick={() => {
            const { id } = this.props.match.params
            this.fetchDetails(id)
          }}>
            Retry
          </button>
        </div>
      )
    }

    if (!movie) return null

    const {
      title,
      poster_path,
      backdrop_path,
      vote_average,
      runtime,
      genres,
      release_date,
      overview,
      tagline,
    } = movie

    const rating = vote_average ? vote_average.toFixed(1) : 'N/A'
    const year = release_date ? release_date.slice(0, 4) : 'N/A'
    const genreList = genres ? genres.map(g => g.name).join(' · ') : 'N/A'
    const ratingClass =
      vote_average >= 7 ? 'rating-high' : vote_average >= 5 ? 'rating-mid' : 'rating-low'

    return (
      <div className="movie-details-page">
        {/* Backdrop */}
        {backdrop_path && (
          <div
            className="details-backdrop"
            style={{
              backgroundImage: `url(https://image.tmdb.org/t/p/w1280${backdrop_path})`,
            }}
          />
        )}
        <div className="details-backdrop-overlay" />

        <div className="details-container">
          {/* Movie Details Section */}
          <section className="details-section">
            <div className="details-poster-wrap">
              <img
                src={poster_path ? `${IMAGE_BASE_ORIG}${poster_path}` : PLACEHOLDER_POSTER}
                alt={title}
                className="details-poster"
              />
            </div>

            <div className="details-info">
              <h1 className="details-title">{title}</h1>
              {tagline && <p className="details-tagline">&ldquo;{tagline}&rdquo;</p>}

              <div className="details-meta">
                <div className={`details-rating ${ratingClass}`}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <span>{rating}</span>
                  <span className="rating-max">/10</span>
                </div>

                <div className="meta-pill">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  {this.formatRuntime(runtime)}
                </div>

                <div className="meta-pill">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  {year}
                </div>
              </div>

              {genres && (
                <div className="genres-wrap">
                  {genres.map(g => (
                    <span key={g.id} className="genre-tag">{g.name}</span>
                  ))}
                </div>
              )}

              <div className="details-divider" />

              <div className="details-field">
                <span className="field-label">Duration</span>
                <span className="field-value">{this.formatRuntime(runtime)}</span>
              </div>
              <div className="details-field">
                <span className="field-label">Genre</span>
                <span className="field-value">{genreList}</span>
              </div>
              <div className="details-field">
                <span className="field-label">Release Date</span>
                <span className="field-value">{release_date || 'N/A'}</span>
              </div>
              <div className="details-field">
                <span className="field-label">Rating</span>
                <span className="field-value">{rating} / 10</span>
              </div>

              {overview && (
                <div className="overview-section">
                  <h3 className="overview-label">Overview</h3>
                  <p className="overview-text">{overview}</p>
                </div>
              )}
            </div>
          </section>

          {/* Cast Section */}
          {cast.length > 0 && (
            <section className="cast-section">
              <h2 className="cast-title">
                <span>Cast</span>
              </h2>
              <div className="cast-grid">
                {cast.map(member => (
                  <div key={member.cast_id || member.id} className="cast-card">
                    <div className="cast-img-wrap">
                      <img
                        src={
                          member.profile_path
                            ? `${IMAGE_BASE_SMALL}${member.profile_path}`
                            : PLACEHOLDER_CAST
                        }
                        alt={member.name}
                        className="cast-img"
                        loading="lazy"
                      />
                    </div>
                    <div className="cast-info">
                      <p className="cast-name">{member.name}</p>
                      <p className="cast-character">{member.character || '—'}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    )
  }
}

export default MovieDetails