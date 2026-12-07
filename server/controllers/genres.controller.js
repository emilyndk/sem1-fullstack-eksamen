import * as genresRepository from "../repositories/genres.repository.js";
// import HTTPError from "../errorhandling/HTTPError.js";

export async function getAllGenres(req, res) {
  const allGenres = await genresRepository.getAllGenres();
  res.json(allGenres);
}

export async function getSingleGenre(req, res) {
  const { id } = req.params;

  const genre = await genresRepository.getGenreById(id);

  if (genre) {
    return res.status(200).json(genre);
  }

  // throw new HTTPError(404, "Genre does not exist");
}
