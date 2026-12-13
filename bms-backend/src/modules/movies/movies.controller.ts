import {Request, Response,NextFunction} from 'express';
import * as movieService from './movies.service';

export const createMovie = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const movie = await movieService.createMovie(req.body);
        res.status(201).json(movie);
    } catch (error) {
        next(error);
    }
}

export const getAllMovies = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const movies = await movieService.getAllMovies();
        res.status(200).json(movies);
    } catch (error) {
        next(error);
    }
}

export const getMovieById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const movie = await movieService.getMovieById(req.params.id);
        if (!movie) {
             res.status(404).json({ message: 'Movie not found' });
        }
        res.status(200).json(movie);
    } catch (error) {
        next(error);
    }
}

export const getMovieByVotes = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const limit = parseInt(req.query.limit as string) || 10;
        const movies = await movieService.getMovieByVotes(limit);
        res.status(200).json(movies);
    } catch (error) {
        next(error);
    }
}

