import { NextFunction, Request, Response } from "express";
import { Types } from "mongoose";
import * as showService from "./show.service";

const badRequest = (message: string): Error & { status: number } =>
  Object.assign(new Error(message), { status: 400 });

export const createShow = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const show = await showService.createShow(req.body);
    res.status(201).json(show);
  } catch (error) {
    next(error);
  }
};

export const getShowsByMovieDate = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { movieId, date } = req.params;
    if (!Types.ObjectId.isValid(movieId)) {
      next(badRequest("movieId must be a valid MongoDB ObjectId"));
      return;
    }

    const shows = await showService.getShowsByMovieDate(movieId, date);
    res.status(200).json(shows);
  } catch (error) {
    next(error);
  }
};

export const getShowById = async (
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

    const show = await showService.getShowById(id);
    if (!show) {
      res.status(404).json({ message: "Show not found" });
      return;
    }
    res.status(200).json(show);
  } catch (error) {
    next(error);
  }
};

export const updateSeatStatus = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { showId, row, seatNumber: seatNumberParam } = req.query as {
      showId: string;
      row: string;
      seatNumber: string;
    };
    const seatNumber = Number(seatNumberParam);
    if (!Types.ObjectId.isValid(showId)) {
      next(badRequest("showId must be a valid MongoDB ObjectId"));
      return;
    }
    if (!Number.isInteger(seatNumber) || seatNumber < 1) {
      next(badRequest("seatNumber must be a positive integer"));
      return;
    }

    const show = await showService.updateSeatStatus(
      showId,
      row,
      seatNumber,
      req.body.status,
    );
    if (!show) {
      res.status(404).json({ message: "Show or seat not found" });
      return;
    }
    res.status(200).json(show);
  } catch (error) {
    next(error);
  }
};
