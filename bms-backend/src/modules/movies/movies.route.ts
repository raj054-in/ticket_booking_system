import express from 'express';
import * as movieController from './movies.controller'; 
import {validate} from '../../middleware/validate'; 
import {createMovieZodSchema} from './movies.validation';

const router = express.Router();

router.post('/', validate(createMovieZodSchema), movieController.createMovie);
router.get('/', movieController.getAllMovies);
router.get('/top', movieController.getMovieByVotes);
router.get('/:id', movieController.getMovieById);

export default router;