import { IShow, SeatStatus } from "./show.interface";
import { ShowModel } from "./show.model";
import { CreateShowInput } from "./show.validation";
import { generateSeatLayout } from "../../utils";

export const createShow = async (showData: CreateShowInput): Promise<IShow> => {
  const show = new ShowModel({
    ...showData,
    seatLayout: generateSeatLayout(),
  });
  return show.save();
};

export const getShowsByMovieDate = async (
  movieId: string,
  date: string,
): Promise<IShow[]> => ShowModel.find({ movie: movieId, date });

export const getShowById = async (id: string): Promise<IShow | null> =>
  ShowModel.findById(id);

export const updateSeatStatus = async (
  showId: string,
  row: string,
  seatNumber: number,
  status: SeatStatus,
): Promise<IShow | null> =>
  ShowModel.findOneAndUpdate(
    {
      _id: showId,
      seatLayout: {
        $elemMatch: {
          row,
          seats: { $elemMatch: { number: seatNumber } },
        },
      },
    },
    {
      $set: {
        "seatLayout.$[seatRow].seats.$[seat].status": status,
      },
    },
    {
      arrayFilters: [{ "seatRow.row": row }, { "seat.number": seatNumber }],
      new: true,
      runValidators: true,
    },
  );
