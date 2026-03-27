import {Component} from 'react'
import MovieCard from '../MovieCard/MovieCard'
import Pagination from '../Pagination/Pagination'
import API_KEY from '../../constants/apiKey'
import './SearchedMovies.css'

const STATUS = {
  IDLE: 'IDLE',
  LOADING: 'LOADING',
  SUCCESS: 'SUCCESS',
  FAILURE: 'FAILURE',
}

class SearchedMovies extends Component {
  state = {
    movies: [],
    status: STATUS.IDLE,
    currentPage: 1,
    totalPages: 1,
    query: '',
  }

  componentDidMount() {
    const query =
      new URLSearchParams(this.props.location.search).get('query') || ''
    if (query) {
      this.setState({query})
      this.fetchMovies(query, 1)
    }
  }

  componentDidUpdate(prevProps) {
    const prevQuery =
      new URLSearchParams(prevProps.location.search).get('query') || ''
    const currQuery =
      new URLSearchParams(this.props.location.search).get('query') || ''
    if (currQuery !== prevQuery) {
      this.setState({query: currQuery, currentPage: 1})
      if (currQuery) this.fetchMovies(currQuery, 1)
    }
  }

  fetchMovies = async (query, page) => {
    this.setState({status: STATUS.LOADING})
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(
          query,
        )}&page=${page}`,
      )
      if (!res.ok) throw new Error('Failed')
      const data = await res.json()
      this.setState({
        movies: data.results,
        totalPages: Math.min(data.total_pages, 500),
        status: STATUS.SUCCESS,
      })
    } catch {
      this.setState({status: STATUS.FAILURE})
    }
  }

  handlePageChange = page => {
    const {query} = this.state
    this.setState({currentPage: page})
    this.fetchMovies(query, page)
    window.scrollTo({top: 0, behavior: 'smooth'})
  }

  render() {
    const {movies, status, currentPage, totalPages, query} = this.state

    return (
      <div className="page-container search-page">
        {/* Heading is ALWAYS the first rendered element — no conditionals around it */}
        <h1 className="page-title">Search Results</h1>

        {query && (
          <p className="page-subtitle">
            Results for &ldquo;
            <span className="search-query-highlight">{query}</span>&rdquo;
          </p>
        )}

        {status === STATUS.LOADING && (
          <div className="loader-container">
            <div className="loader" />
          </div>
        )}

        {status === STATUS.FAILURE && (
          <div className="error-container">
            <h2>Something went wrong</h2>
            <p>Failed to fetch results. Please try again.</p>
          </div>
        )}

        {status === STATUS.SUCCESS && movies.length === 0 && (
          <div className="no-results">
            <div className="no-results-icon">🎬</div>
            <h2>No movies found</h2>
            <p>We couldn&apos;t find anything for &ldquo;{query}&rdquo;.</p>
          </div>
        )}

        {status === STATUS.SUCCESS && movies.length > 0 && (
          <>
            <div className="movies-grid">
              {movies.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={this.handlePageChange}
            />
          </>
        )}
      </div>
    )
  }
}

export default SearchedMovies
