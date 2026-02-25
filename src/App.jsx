import { useState } from "react";
import "./App.css";
import { findMovie } from "./services/moveapi";
import notFoundImg from "./assets/img/NotFound.png";
import firtsImg from "./assets/img/firtsImg.png";
import { ClockLoader } from "react-spinners";

function App() {
  const [movie, setMovie] = useState({
    title: "",
    year: "",
    imdbRating: 0,
    poster: firtsImg,
    genre: "EXPECTING",
    plot: "",
  });

  const [inputNameMovie, setInputNameMovie] = useState("");
  const [loading, setLoading] = useState(false);

  //Handle Submit
  const handleSubmit = async () => {
    try {
      setLoading(true);

      if (inputNameMovie === "") return alert("Write a movie title");

      const response = await findMovie(inputNameMovie.toLowerCase());
      setInputNameMovie("");

      setMovie({
        title: response.Title,
        year: response.Year,
        imdbRating: response.imdbRating,
        poster: response.Poster,
        genre: response.Genre,
        plot: response.Plot,
      });
    } catch (error) {
      console.error(error.message);
      setInputNameMovie("");
      setMovie({
        title: "Not Found",
        year: "0000",
        imdbRating: 0,
        poster: notFoundImg,
        genre: "Not Found",
        plot: "Not Found",
      });
    } finally {
      setLoading(false);
    }
  };

  const individualGender = movie.genre?.split(",");

  const capitalLetters = movie.title?.toUpperCase();

  return (
    <>
      {loading && (
        <section className="loading">
          <ClockLoader className="loading" color="white" size={30} />
          <label>cargando</label>
        </section>
      )}

      <main className="content" style={{ "--img": `url("${movie.poster}")` }}>
        <h2>Movie search engine:</h2>
        <input
          type="text"
          value={inputNameMovie}
          onChange={(e) => setInputNameMovie(e.target.value)}
        />
        <button disabled={loading} onClick={() => handleSubmit()}>
          SUBMIT
        </button>
        <section className="card">
          <article className="media">
            <img src={movie.poster} alt={"Poster of: " + movie.title} />
          </article>

          <article className="info">
            <article className="Gender">
              {individualGender?.map((item, key) => (
                <h4 key={key}>{item}</h4>
              ))}
            </article>
            <h2>{capitalLetters}</h2>

            <article className="movieDetails">
              <h4>{movie.year}</h4>
              <p>
                <span>⭐</span>
                {movie.imdbRating}
              </p>
            </article>

            <p>{movie.plot}</p>
          </article>
        </section>
      </main>
    </>
  );
}

export default App;
