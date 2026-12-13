import express from 'express';
import movieRoutes from '../modules/movies/movies.route';
import showRoutes from '../modules/show/show.route';
import theaterRoutes from '../modules/theater/theater.route';
const router = express.Router();

router.use('/movies', movieRoutes);
router.use('/shows', showRoutes);
router.use('/theaters', theaterRoutes);


export default router;