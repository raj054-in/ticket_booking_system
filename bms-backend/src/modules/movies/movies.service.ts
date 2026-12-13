import {IMovie} from './movies.interface';
import {MovieModel} from './movies.model';

export const createMovie = async (movieData: IMovie): Promise<IMovie> => {
    const movie = new MovieModel(movieData);
    return await movie.save();
}
export const getAllMovies = async (): Promise<IMovie[]> => {
    return await MovieModel.find();
}
export const getMovieById = async (id: string): Promise<IMovie | null> => { 
    return await MovieModel.findById(id);
}
export const getMovieByVotes = async (limit: number): Promise<IMovie[]> => {
    return await MovieModel.find().sort({ votes: -1 }).limit(limit);
}