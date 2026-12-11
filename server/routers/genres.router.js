import express from "express";
import * as genresController from "../controllers/genres.controller.js";

const router = express.Router();

// bruges ikke tror jeg
router.get("/", genresController.getAllGenres);
router.get("/:id", genresController.getSingleGenre);
// bruges
router.get("/films/:filmId", genresController.getGenresByFilmId);

export default router;
