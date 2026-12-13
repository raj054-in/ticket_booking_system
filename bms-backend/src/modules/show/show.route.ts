import express from "express";
import { validate } from "../../middleware/validate";
import * as showController from "./show.controller";
import {
  createShowSchema,
  updateSeatStatusSchema,
} from "./show.validation";

const router = express.Router();

router.post("/", validate(createShowSchema), showController.createShow);
router.get(
  "/movie/:movieId/date/:date",
  showController.getShowsByMovieDate,
);
router.patch(
  "/:showId/seats/:row/:seatNumber",
  validate(updateSeatStatusSchema),
  showController.updateSeatStatus,
);
router.get("/:id", showController.getShowById);

export default router;
