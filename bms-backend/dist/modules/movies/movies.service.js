"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMovieByVotes = exports.getMovieById = exports.getAllMovies = exports.createMovie = void 0;
const movies_model_1 = require("./movies.model");
const createMovie = async (movieData) => {
    const movie = new movies_model_1.MovieModel(movieData);
    return await movie.save();
};
exports.createMovie = createMovie;
const getAllMovies = async () => {
    return await movies_model_1.MovieModel.find();
};
exports.getAllMovies = getAllMovies;
const getMovieById = async (id) => {
    return await movies_model_1.MovieModel.findById(id);
};
exports.getMovieById = getMovieById;
const getMovieByVotes = async (limit) => {
    return await movies_model_1.MovieModel.find().sort({ votes: -1 }).limit(limit);
};
exports.getMovieByVotes = getMovieByVotes;
