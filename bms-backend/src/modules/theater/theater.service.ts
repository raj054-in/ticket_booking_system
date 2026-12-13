import { IThreater } from "./theater.interface";
import { TheaterModel } from "./theater.model";
import { CreateTheaterInput } from "./theater.validation";

export const createTheater = async (
  theaterData: CreateTheaterInput,
): Promise<IThreater> => {
  const theater = new TheaterModel(theaterData);
  return theater.save();
};

export const getAllTheater = async (): Promise<IThreater[]> =>
  TheaterModel.find();

export const getTheaterById = async (
  id: string,
): Promise<IThreater | null> => TheaterModel.findById(id);

export const getTheaterByState = async (
  state: string,
): Promise<IThreater[]> => TheaterModel.find({ state });
