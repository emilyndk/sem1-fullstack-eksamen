import * as actorsRepository from "../repositories/actors.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

export async function getAllActors(req, res) {
  const allActors = await actorsRepository.getAllActors();
  res.json(allActors);
}

export async function getSingleActor(req, res) {
  const { id } = req.params;

  const actor = await actorsRepository.getActorById(id);

  if (actor) {
    return res.status(200).json(actor);
  }

  throw new HTTPError(404, "Actor does not exist");
}

// vises på filmdetails siden
export async function getActorsByFilmId(req, res) {
  const { filmId } = req.params;
  const actors = await actorsRepository.getActorsByFilmId(filmId);

  return res.status(200).json(actors);
}
