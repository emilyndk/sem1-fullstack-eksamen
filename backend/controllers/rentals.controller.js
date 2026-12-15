import * as rentalsService from "../service/rentals.service.js";
import * as rentalsRepository from "../repositories/rentals.repository.js";
import { CreateRentalDTO } from "../dtos/rentals.dto.js";
import HTTPError from "../errorhandling/HTTPError.js";

// GET

/* i rentals.router.js skrev jeg router.get("/", rentalsController.getAllRentals); hvilket betyder at
når client laver en GET request på stien localhost300/rentals/ så sender den infoen i de 2 ting der gribes, videre til
denne funktion getAllRentals i controlleren
controlleren tager 2 ting, som jeg kalder req og res
inde i req er der et objekt som indeholder alt det klienten sendte,
(det er Express der bygger req objektet udfra klientens HTTP request
og den giver mig også et res-objekt så jeg kan sende noget tilbage til klienten)
req ineholder:
- fx params (oppe i URLen fx hvis jeg vil slette en rental med id 4 laver jeg en DELETE request og skriver localhost3000/rentals/4),
- body (hvis det er en put eller post sender man nogt i json body)
*/

export async function getRentalsByCustomerId(req, res) {
  // udtrækker key'en customerId fra url'en i toppen af bruno, så vi bruger object destructuring
  // det er i rentals.router.js at jeg definerer hvad customerId skal hedde, og så skriver jeg i urlen i bruno på dens plads et tal
  // det er derfor den ved hvad det er
  // dybere forklaring:
  // jeg skriver dette i rentals.router.js: router.get("/customers/:customerId", rentalsController.getRentalsByCustomerId);
  // jeg skriver i bruno hvis jeg vil se hvilke rentals customer med id 7 har: http://localhost:300/rentals/customers/7
  // så ved den at customerId's værdi er 7, da 7 står på :customerId's plads
  // så jeg kan ikke bare skrive const { bla } = req.params; med mindre jeg i rentals.router.js havde skrevet router.get("/customers/:bla
  const { customerId } = req.params;
  const rentals = await rentalsService.getRentalsForCustomer(customerId);
  return res.status(200).json(rentals);
}

// bruger ikke på siden
export async function getAllRentals(req, res) {
  const rentals = await rentalsRepository.getAllRentals();

  res.status(200).json(rentals);
}
// bruger ikke på siden
export async function getSingleRental(req, res) {
  const { id } = req.params;
  const rental = await rentalsRepository.getRentalById(id);

  if (!rental) {
    throw new HTTPError(404, "Rental does not exist");
  }

  res.status(200).json(rental);
}

// CREATE

export async function createRental(req, res) {
  const parsedData = CreateRentalDTO.parse(req.body);
  const created = await rentalsService.createRental(parsedData);
  res.status(201).json(created);
}

// UPDATE

// Bruges ikke på siden
export async function updateRental(req, res) {
  const { id } = req.params;
  const updated = await rentalsRepository.updateRental(id, req.body);

  if (!updated) {
    throw new HTTPError(404, "Rental does not exist");
  }

  res.status(200).json(updated);
}

// DELETE

export async function deleteRental(req, res) {
  const { id } = req.params;
  const deleted = await rentalsRepository.deleteRental(id);

  if (!deleted) {
    throw new HTTPError(404, "Rental does not exist");
  }

  res.status(200).json({ message: "Rental deleted" });
}
