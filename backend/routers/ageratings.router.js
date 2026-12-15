import express from "express";
import * as ageratingsController from "../controllers/ageratings.controller.js";

const router = express.Router();

router.get("/", ageratingsController.getAllAgeratings);
router.get("/:id", ageratingsController.getSingleAgerating);

export default router;
