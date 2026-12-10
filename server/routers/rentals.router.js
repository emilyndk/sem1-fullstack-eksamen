import express from "express";
import * as rentalsController from "../controllers/rentals.controller.js";

const router = express.Router();

router.get("/", rentalsController.getAllRentals);
router.get("/:id", rentalsController.getSingleRental);
router.post("/", rentalsController.createRental);

// bruges ikke på siden
router.delete("/:id", rentalsController.deleteRental);
router.put("/:id", rentalsController.updateRental);

export default router;
