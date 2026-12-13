import mongoose     from 'mongoose';
import { IMovie }     from './movies.interface'; 

const movieSchema = new mongoose.Schema<IMovie>({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    duration: {
        type: String,
        required: true,
    },
    releaseDate: {
        type: Date,
        required: true
    },
    languages: {
        type: [String], 
        required: true,
    },
    certification: {
        type: String,
        required: true,
    },
    posterUrl: {
        type: String,
        required: true,
    },
    rating: {
        type: Number,
        required: true,
    },
    votes: {
        type: Number,
        required: true,
    },
    formats: {
        type: [String],
        default: ["2D"],
        required: false,
    },
}, {
    timestamps: true,
});

export const MovieModel = mongoose.model<IMovie>('Movie', movieSchema);