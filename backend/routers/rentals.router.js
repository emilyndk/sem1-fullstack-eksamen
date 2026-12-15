import express from "express";
import * as rentalsController from "../controllers/rentals.controller.js";

const router = express.Router();

// vi behøver ikke at skrive router.get("/rentals", rentalsController.getAllRentals);
// fordi i server.js har vi allerede skrevet: app.use("/rentals", rentalsRouter);
router.get("/", rentalsController.getAllRentals);
router.get("/:id", rentalsController.getSingleRental);
router.post("/", rentalsController.createRental);
// grunden til vi ikke bruger rentals/6/customers/7 er fordi at så vil den kun hente den specifike rental med det id hvis den tilhører
// en specifik customer. vi vil gerne hente alle rentals for en specifik customer
router.get("/customers/:customerId", rentalsController.getRentalsByCustomerId);

// bruges ikke på siden
router.delete("/:id", rentalsController.deleteRental);
router.put("/:id", rentalsController.updateRental);

export default router;
