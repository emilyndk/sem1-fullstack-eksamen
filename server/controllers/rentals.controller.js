import * as rentalsService from "../service/rentals.service.js";
import * as rentalsRepository from "../repositories/rentals.repository.js";
import { CreateRentalDTO } from "../dtos/rentals.dto.js";
import HTTPError from "../errorhandling/HTTPError.js";

export async function getAllRentals(req, res) {
  const { customerId } = req.query;

  // Hvis man sender ?customerId=... med kører jeg service-laget
  // så expired rentals opdateres og deles i active og history
  if (customerId) {
    const rentals = await rentalsService.getRentalsForCustomer(customerId);
    return res.status(200).json(rentals);
  }

  const allRentals = await rentalsRepository.getAllRentals();
  res.status(200).json(allRentals);
}

export async function getSingleRental(req, res) {
  const { id } = req.params;
  const rental = await rentalsRepository.getRentalById(id);

  if (!rental) {
    throw new HTTPError(404, "Rental does not exist");
  }

  res.status(200).json(rental);
}

export async function createRental(req, res) {
  const parsedData = CreateRentalDTO.parse(req.body);
  const created = await rentalsService.createRental(parsedData);
  res.status(201).json(created);
}

// Bruges ikke på siden
export async function updateRental(req, res) {
  const { id } = req.params;
  const updated = await rentalsRepository.updateRental(id, req.body);

  if (!updated) {
    throw new HTTPError(404, "Rental does not exist");
  }

  res.status(200).json(updated);
}

export async function deleteRental(req, res) {
  const { id } = req.params;
  const deleted = await rentalsRepository.deleteRental(id);

  if (!deleted) {
    throw new HTTPError(404, "Rental does not exist");
  }

  res.status(200).json({ message: "Rental deleted" });
}
