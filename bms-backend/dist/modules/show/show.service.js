"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSeatStatus = exports.getShowById = exports.getShowsByMovieDate = exports.createShow = void 0;
const show_model_1 = require("./show.model");
const utils_1 = require("../../utils");
const createShow = async (showData) => {
    const show = new show_model_1.ShowModel({
        ...showData,
        seatLayout: (0, utils_1.generateSeatLayout)(),
    });
    return show.save();
};
exports.createShow = createShow;
const getShowsByMovieDate = async (movieId, date) => show_model_1.ShowModel.find({ movie: movieId, date });
exports.getShowsByMovieDate = getShowsByMovieDate;
const getShowById = async (id) => show_model_1.ShowModel.findById(id);
exports.getShowById = getShowById;
const updateSeatStatus = async (showId, row, seatNumber, status) => show_model_1.ShowModel.findOneAndUpdate({
    _id: showId,
    seatLayout: {
        $elemMatch: {
            row,
            seats: { $elemMatch: { number: seatNumber } },
        },
    },
}, {
    $set: {
        "seatLayout.$[seatRow].seats.$[seat].status": status,
    },
}, {
    arrayFilters: [{ "seatRow.row": row }, { "seat.number": seatNumber }],
    new: true,
    runValidators: true,
});
exports.updateSeatStatus = updateSeatStatus;
