import { NextFunction, Request, Response } from "express";
import { Types } from "mongoose";
import * as theaterService from "./theater.service";

const badRequest = (message: string): Error & { status: number } =>
  Object.assign(new Error(message), { status: 400 });

export const createTheater = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const theater = await theaterService.createTheater(req.body);
    res.status(201).json(theater);
  } catch (error) {
    next(error);
  }
};

export const getAllTheater = async (
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const theaters = await theaterService.getAllTheater();
    res.status(200).json(theaters);
  } catch (error) {
    next(error);
  }
};

export const getTheaterById = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;
    if (!Types.ObjectId.isValid(id)) {
      next(badRequest("id must be a valid MongoDB ObjectId"));
      return;
    }

    const theater = await theaterService.getTheaterById(id);
    if (!theater) {
      res.status(404).json({ message: "Theater not found" });
      return;
    }
    res.status(200).json(theater);
  } catch (error) {
    next(error);
  }
};

export const getTheaterByState = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const theaters = await theaterService.getTheaterByState(req.params.state);
    res.status(200).json(theaters);
  } catch (error) {
    next(error);
  }
};
