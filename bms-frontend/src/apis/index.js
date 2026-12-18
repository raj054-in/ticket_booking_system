import { axiosWrapper } from "./axiosWrapper";

// Movies
export const createMovie = (data) => axiosWrapper.post("/movies", data);
export const getAllMovies = () => axiosWrapper.get("/movies");
export const getTopMovies = () => axiosWrapper.get("/movies/top");
export const getMovieById = (id) =>
  axiosWrapper.get(`/movies/${encodeURIComponent(id)}`);

// Shows
export const createShow = (data) => axiosWrapper.post("/shows", data);
export const getShowsByMovieDate = (movieId, date) =>
  axiosWrapper.get(
    `/shows/movie/${encodeURIComponent(movieId)}/date/${encodeURIComponent(date)}`,
  );
export const getShowById = (id) =>
  axiosWrapper.get(`/shows/${encodeURIComponent(id)}`);

// Theaters
export const createTheater = (data) => axiosWrapper.post("/theaters", data);
export const getAllTheaters = () => axiosWrapper.get("/theaters");
export const getTheatersByState = (state) =>
  axiosWrapper.get(`/theaters/state/${encodeURIComponent(state)}`);
export const getTheaterById = (id) =>
  axiosWrapper.get(`/theaters/${encodeURIComponent(id)}`);
