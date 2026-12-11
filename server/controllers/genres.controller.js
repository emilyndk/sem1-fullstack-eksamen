import * as genresRepository from "../repositories/genres.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

export async function getAllGenres(req, res) {
  const allGenres = await genresRepository.getAllGenres();
  // man behøver ikke at skrive return hvis det er den sidste linje i koden, man bruger tit return til at stoppe koden tidligt så
  // i dette tilfælde vil der ske det samme hvis jeg skrev return res.json(allGenres)
  res.json(allGenres);
}

export async function getSingleGenre(req, res) {
  const { id } = req.params;

  const genre = await genresRepository.getGenreById(id);

  if (genre) {
    return res.status(200).json(genre);
  }

  throw new HTTPError(404, "Genre does not exist");
}

export async function getGenresByFilmId(req, res) {
  const { filmId } = req.params;

  const genres = await genresRepository.getGenresByFilmId(filmId);
  return res.status(200).json(genres);
}
