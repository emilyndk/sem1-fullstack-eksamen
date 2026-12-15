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

export async function getFilmsByActorId(req, res) {
  const { actorId } = req.params;

  const films = await filmsRepository.getFilmsByActorId(actorId);
  return res.status(200).json(films);
}

export async function getFilmsByGenreId(req, res) {
  const { genreId } = req.params;

  const films = await filmsRepository.getFilmsByGenreId(genreId);
  return res.status(200).json(films);
}
