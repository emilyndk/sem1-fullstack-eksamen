import * as filmsRepository from "../repositories/films.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

export async function getAllFilms(req, res) {
  const allFilms = await filmsRepository.getAllFilms();
  res.json(allFilms);
}

export async function getSingleFilm(req, res) {
  const { id } = req.params;

  const film = await filmsRepository.getFilmById(id);

  if (film) {
    return res.status(200).json(film);
  }

  throw new HTTPError(404, "Film does not exist");
}
