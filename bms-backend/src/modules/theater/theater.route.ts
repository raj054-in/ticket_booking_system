import express from "express";
import { validate } from "../../middleware/validate";
import * as theaterController from "./theater.controller";
import { createTheaterSchema } from "./theater.validation";

const router = express.Router();

router.post("/", validate(createTheaterSchema), theaterController.createTheater);
router.get("/", theaterController.getAllTheater);
router.get("/state/:state", theaterController.getTheaterByState);
router.get("/:id", theaterController.getTheaterById);

export default router;
