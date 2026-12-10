import * as rentalsRepository from "../repositories/rentals.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

const MAX_ACTIVE_RENTALS = 5;

export async function getRentalsForCustomer(customerId) {
  const numericCustomerId = Number(customerId);
  if (!numericCustomerId) {
    throw new HTTPError(400, "Valid customer ID is required");
  }

  // 1. Automatisk "returnering" af lejninger hvor 24 timer er gået
  await rentalsRepository.returnExpiredRentals(numericCustomerId);

  // 2. Hent alle lejninger for kunden og del op i active og history
  const rentals =
    await rentalsRepository.getRentalsByCustomerId(numericCustomerId);

  return {
    active: rentals.filter((rental) => rental.returned_at === null),
    history: rentals.filter((rental) => rental.returned_at !== null),
  };
}

export async function createRental({ customer_id, film_id }) {
  // 1. Opdater udløbne lejninger først, så vi tæller rigtigt
  await rentalsRepository.returnExpiredRentals(customer_id);

  // 2. Hent nuværende aktive lejninger (returned_at IS NULL)
  const activeRentals =
    await rentalsRepository.getActiveRentalsByCustomerId(customer_id);

  // 3. Regel: Maks 5 aktive lejninger på én gang
  if (activeRentals.length >= MAX_ACTIVE_RENTALS) {
    throw new HTTPError(
      400,
      "You can only have up to 5 active rentals at a time",
    );
  }

  // 4. Regel: Må ikke leje samme film igen, hvis den allerede er aktivt lejet
  const alreadyHasActiveRental = activeRentals.some(
    (rental) => Number(rental.film_id) === Number(film_id),
  );
  if (alreadyHasActiveRental) {
    throw new HTTPError(400, "You already have an active rental for this film");
  }

  // 5. Opret lejning (rental_at og due_at sættes af databasen, returned_at er NULL)
  return await rentalsRepository.createRental({ customer_id, film_id });
}
