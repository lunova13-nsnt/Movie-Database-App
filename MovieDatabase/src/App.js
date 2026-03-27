import { BrowserRouter, Route, Switch } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import PopularMovies from './components/PopularMovies/PopularMovies'
import TopRatedMovies from './components/TopRatedMovies/TopRatedMovies'
import UpcomingMovies from './components/UpcomingMovies/UpcomingMovies'
import MovieDetails from './components/MovieDetails/MovieDetails'
import SearchedMovies from './components/SearchedMovies/SearchedMovies'
import './App.css'

const App = () => (
  <BrowserRouter>
    <Navbar />
    <Switch>
      <Route exact path="/" component={PopularMovies} />
      <Route exact path="/top-rated" component={TopRatedMovies} />
      <Route exact path="/upcoming" component={UpcomingMovies} />
      <Route exact path="/movies/:id" component={MovieDetails} />
      <Route exact path="/search" component={SearchedMovies} />
    </Switch>
  </BrowserRouter>
)

export default App