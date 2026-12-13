import { Types } from "mongoose";

export type SeatStatus = "AVAILABLE" | "BOOKED" | "BLOCKED";

export interface IShow {
  _id?: string;
  movie: Types.ObjectId;
  theater: Types.ObjectId;
  location: string;
  format: "2D" | "3D" | "IMAX" | "PVR PXL";
  audioType?: string;
  startTime: string;
  date: string;
  priceMap: Record<string, number>;
  seatLayout: {
    row: string;
    seats: {
      number: number;
      status: SeatStatus;
    }[];
  }[];
  createdAt?: Date;
  updatedAt?: Date;
}
