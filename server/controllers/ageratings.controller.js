import * as ageratingsRepository from "../repositories/ageratings.repository.js";
// import HTTPError from "../errorhandling/HTTPError.js";

export async function getAllAgeratings(req, res) {
  const allAgeratings = await ageratingsRepository.getAllAgeratings();
  res.json(allAgeratings);
}

export async function getSingleAgerating(req, res) {
  const { id } = req.params;

  const agerating = await ageratingsRepository.getAgeratingById(id);

  if (agerating) {
    return res.status(200).json(agerating);
  }

  // throw new HTTPError(404, "Age rating does not exist");
}
