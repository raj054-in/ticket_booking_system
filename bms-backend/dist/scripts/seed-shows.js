"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedShow = void 0;
// seed/showSeeder.ts
const mongoose_1 = __importDefault(require("mongoose"));
const dayjs_1 = __importDefault(require("dayjs"));
const dotenv_1 = __importDefault(require("dotenv"));
const movies_model_1 = require("../modules/movies/movies.model");
const theater_model_1 = require("../modules/theater/theater.model");
const show_model_1 = require("../modules/show/show.model");
const db_1 = require("../config/db");
const index_1 = require("../utils/index");
dotenv_1.default.config();
const generatePriceMap = () => new Map([
    ["PREMIUM", 510],
    ["EXECUTIVE", 290],
    ["NORMAL", 270],
]);
const formats = ["2D", "3D", "IMAX", "PVR PXL"];
// 🎞️ Realistic time slots
const fixedTimeSlots = [
    { start: "09:00 AM", end: "11:30 AM" },
    { start: "12:30 PM", end: "03:00 PM" },
    { start: "04:00 PM", end: "06:30 PM" },
    { start: "07:30 PM", end: "10:00 PM" },
    { start: "10:30 PM", end: "01:00 AM" },
];
const seedShow = async () => {
    const movies = await movies_model_1.MovieModel.find().limit(2);
    const theatres = await theater_model_1.TheaterModel.find({ state: "West Bengal" });
    if (!movies.length || !theatres.length) {
        console.error("Movies or theaters not found. Seed movies and West Bengal theaters first.");
        return;
    }
    const today = (0, dayjs_1.default)().startOf("day");
    for (const movie of movies) {
        for (const theatre of theatres) {
            for (let d = 0; d < 2; d++) { // ✅ today and tomorrow
                const showDate = today.add(d, "day");
                const formattedDate = showDate.format("DD-MM-YYYY");
                const numShows = Math.floor(Math.random() * 3) + 2; // 2–4 shows
                const selectedSlots = fixedTimeSlots.slice(0, numShows);
                for (const slot of selectedSlots) {
                    const newShow = new show_model_1.ShowModel({
                        movie: movie._id,
                        theater: theatre._id,
                        location: theatre.state,
                        format: formats[Math.floor(Math.random() * formats.length)],
                        audioType: "Dolby 7.1",
                        startTime: slot.start,
                        date: formattedDate, // ✅ "DD-MM-YYYY"
                        priceMap: generatePriceMap(),
                        seatLayout: (0, index_1.generateSeatLayout)(),
                    });
                    await newShow.save();
                    console.log(`🎬 Show created for ${movie.title} at ${theatre.name} on ${formattedDate} (${slot.start} - ${slot.end})`);
                }
            }
        }
    }
    console.log("✅ Show seeding completed for selected movies in West Bengal.");
};
exports.seedShow = seedShow;
(0, db_1.connectDb)()
    .then(async () => {
    await show_model_1.ShowModel.deleteMany({});
    console.log("🧹 Existing shows deleted.");
    await (0, exports.seedShow)();
    mongoose_1.default.disconnect();
})
    .catch((err) => console.log(err));
