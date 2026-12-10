import express from "express";

import * as filmsController from "../controllers/films.controller.js";

const router = express.Router();

router.get("/", filmsController.getAllFilms);
router.get("/:id", filmsController.getSingleFilm);

export default router;
