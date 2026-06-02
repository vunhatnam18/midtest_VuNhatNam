import { useState } from "react";
import data from "./data";
import "./App.css";

function MovieCard(props) {
  return (
    <div className="movie-card" onClick={() => props.onClickMovie(props.movie)}>
      <img src={props.movie.image} alt={props.movie.movieName} />
      <p className="episode">Episode {props.movie.episode}</p>
      <p className="movie-name">{props.movie.movieName}</p>
    </div>
  );
}

function App() {
  const [selectedMovie, setSelectedMovie] = useState(data[0]);

  const handleClickMovie = (movie) => {
    setSelectedMovie(movie);
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h1 className="logo">Anonime</h1>
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/">List anime</a>
        </div>
        <input
          className="search-input"
          type="text"
          placeholder="Search anime or movie"
        />
      </nav>

      <div className="main-content">
        <h2 className="section-title">Explore</h2>
        <p className="section-sub">What are you gonna watch today ?</p>

        {/* Banner */}
        <div className="banner">
          <img src={selectedMovie.image} alt={selectedMovie.movieName} />
          <div className="banner-info">
            <h2>{selectedMovie.movieName}</h2>
            <p>{selectedMovie.description}</p>
          </div>
        </div>

        <h2 className="section-title">New Release</h2>

        <div className="movie-list">
          {data.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onClickMovie={handleClickMovie}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
