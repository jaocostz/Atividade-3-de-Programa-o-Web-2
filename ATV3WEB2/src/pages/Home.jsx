import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard.jsx";

import "./MoviesGrid.css";

const moviesURL = import.meta.env.VITE_API;
const apiKey = import.meta.env.VITE_API_KEY;

const Home = () => {
    const [topMovies, setTopMovies] = useState([]);

    const getTopRatedMovies = async (url) => {
        const res = await fetch(url);
        const data = await res.json();
        setTopMovies(data.results);
    };

    useEffect(() => {
        const popularURL = `${moviesURL}popular?${apiKey}`;
        console.log(popularURL);
        console.log(popularURL);
        getTopRatedMovies(popularURL);
    }, []);

    console.log(topMovies);

    return (
        <div className="container">
        <h2 className="title">Filmes mais populares:</h2>
        <div className="movies-container">
            {topMovies.length > 0 && topMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
        </div>
        </div>
    );
};

export default Home;