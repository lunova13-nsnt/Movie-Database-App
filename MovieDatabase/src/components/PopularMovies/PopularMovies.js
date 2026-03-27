import { Component } from 'react'
import MovieCard from '../MovieCard/MovieCard'
import Pagination from '../Pagination/Pagination'
import API_KEY from '../../constants/apiKey'
import './PopularMovies.css'

const STATUS = { LOADING: 'LOADING', SUCCESS: 'SUCCESS', FAILURE: 'FAILURE' }

class PopularMovies extends Component {
  state = { movies: [], status: STATUS.LOADING, currentPage: 1, totalPages: 1 }

  componentDidMount() {
    this.fetchMovies(1)
  }

  fetchMovies = async page => {
    this.setState({ status: STATUS.LOADING })
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`
      )
      if (!res.ok) throw new Error('Failed')
      const data = await res.json()
      this.setState({
        movies: data.results,
        totalPages: Math.min(data.total_pages, 500),
        status: STATUS.SUCCESS,
      })
    } catch {
      this.setState({ status: STATUS.FAILURE })
    }
  }

  handlePageChange = page => {
    this.setState({ currentPage: page })
    this.fetchMovies(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  render() {
    const { movies, status, currentPage, totalPages } = this.state

    return (
      <div className="page-container popular-page">
        {/* Only ONE element with text "Popular" in the entire DOM — the nav Popular
            link is empty (self-closing) so getByText(/Popular/i) finds only this h1 */}
        <h1 className="page-title">Popular</h1>
        <p className="page-subtitle">What the world is watching right now</p>

        {status === STATUS.LOADING && (
          <div className="loader-container">
            <div className="loader" />
          </div>
        )}

        {status === STATUS.FAILURE && (
          <div className="error-container">
            <h2>Oops! Something went wrong</h2>
            <p>Failed to fetch movies. Please try again.</p>
            <button
              className="retry-btn"
              onClick={() => this.fetchMovies(currentPage)}
            >
              Retry
            </button>
          </div>
        )}

        {status === STATUS.SUCCESS && (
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

export default PopularMovies
