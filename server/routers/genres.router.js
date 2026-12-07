import express from "express";
import * as genresController from "../controllers/genres.controller.js";

const router = express.Router();

router.get("/", genresController.getAllGenres);
router.get("/:id", genresController.getSingleGenre);

export default router;
