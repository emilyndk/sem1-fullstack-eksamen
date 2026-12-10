import express from "express";
import * as actorsController from "../controllers/actors.controller.js";

const router = express.Router();

router.get("/", actorsController.getAllActors);
router.get("/:id", actorsController.getSingleActor);

export default router;
