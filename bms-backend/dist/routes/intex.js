"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const movies_route_1 = __importDefault(require("../modules/movies/movies.route"));
const show_route_1 = __importDefault(require("../modules/show/show.route"));
const theater_route_1 = __importDefault(require("../modules/theater/theater.route"));
const router = express_1.default.Router();
router.use('/movies', movies_route_1.default);
router.use('/shows', show_route_1.default);
router.use('/theaters', theater_route_1.default);
exports.default = router;
