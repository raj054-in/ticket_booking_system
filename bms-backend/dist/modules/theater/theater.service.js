"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTheaterByState = exports.getTheaterById = exports.getAllTheater = exports.createTheater = void 0;
const theater_model_1 = require("./theater.model");
const createTheater = async (theaterData) => {
    const theater = new theater_model_1.TheaterModel(theaterData);
    return theater.save();
};
exports.createTheater = createTheater;
const getAllTheater = async () => theater_model_1.TheaterModel.find();
exports.getAllTheater = getAllTheater;
const getTheaterById = async (id) => theater_model_1.TheaterModel.findById(id);
exports.getTheaterById = getTheaterById;
const getTheaterByState = async (state) => theater_model_1.TheaterModel.find({ state });
exports.getTheaterByState = getTheaterByState;
