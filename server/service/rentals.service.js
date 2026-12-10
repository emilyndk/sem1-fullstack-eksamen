import * as rentalsRepository from "../repositories/rentals.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

const MAX_ACTIVE_RENTALS = 5;

export async function getRentalsForCustomer(customerId) {
  // Regel 2: Automatisk returnering af rentals hvor 24 timer er gået
  // fordi at backend ikke konstant tjekker hvad klokken er, så gør vi det på denne måde så den tjekker klokken
  // hver gang brugeren foretager sig noget på siden, så skal vi trigger denne funktion returnExpiredRentals som er i vores
  // repository, og repositoryet tjekker om den aktuelle customer har rentals som er expired
  // så den vi tjekker faktisk først hvad klokken er når brugeren foretager sig noget som trigger en funktion fx i dette tilfælde er
  // brugeren gået ind på sin profil hvilket trigger funktionen getRentalsForCustomer da brugeren skal have vist alle sine rentals
  // så vil vi først og fremmest (før vi kalder getRentalsByCustomerId) tjekke hvilke rentals der er expired
  await rentalsRepository.returnExpiredRentals(customerId);

  // Hent alle rentals for kunden og del op i active og history
  const rentals = await rentalsRepository.getRentalsByCustomerId(customerId);

  // returneret et nyt objekt uden navn som jeg opretter nu og her
  // den har to keys altså active og history
  return {
    // værdien af active skal være et nyt array, som jeg laver baseret på rentals
    // jeg bruger filter til at loope gennem rentals arrayet og beholder kun de rentals som ikke har en værdi på returned_at kolonnen
    active: rentals.filter((rental) => rental.returned_at === null),
    // history værdien er et nyt array baseret på rentals, og vi beholder kun de rentals som HAR en værdi på returned_at kolonnen
    // (dvs. hvis en rental række har en værdi på returned_at så er den returneret)
    history: rentals.filter((rental) => rental.returned_at !== null),
  };
}
// vi bruger object destructuring (der er {} rundt om customer_id, film_id) fordi i controller kalder vi denne funktion
// og propper req.body ind som argument, og her udtrækker vi customer_id og film_id fra bodyen
export async function createRental({ customer_id, film_id }) {
  // Regel 1: Maks 5 aktive lejninger på 1 gang

  // Opdater udløbne lejninger først, så vi tæller rigtigt
  // vi skal tjekke om brugeren overhovedet må leje filmen, altså vi skal tjekke om brugeren ikke har 5 rentals, og derfor
  // vil vi først returnere de expired rentals, så derfor kalder vi returnExpiredRentals for at tjekke om denne customer har expired rentals
  await rentalsRepository.returnExpiredRentals(customer_id);

  // Hent nuværende aktive rentals (hvor returned_at IS NULL)
  const activeRentals =
    await rentalsRepository.getActiveRentalsByCustomerId(customer_id);

  // hvis antallet af rækker som getActiveRentalsByCustomerId returnerer er lig med eller større end 5, throwes der en error
  if (activeRentals.length >= MAX_ACTIVE_RENTALS) {
    throw new HTTPError(
      400,
      "You can only have up to 5 active rentals at a time",
    );
  }

  // Regel 3: Kunde kan ikke leje en film som kunden allerede er igang med at leje
  // laver en for...of loop til at gennemgå alle items i activeRentals og giver dem den midlertidige variabel const rental og
  // tjekker om item'ets film_id er det samme som den film_id på den film som kunden prøver at leje
  for (const rental of activeRentals) {
    if (rental.film_id === film_id) {
      throw new HTTPError(
        400,
        "You already have an active rental for this film",
      );
    }
  }

  // Opret rental (rental_at og due_at sættes af databasen, returned_at er NULL)
  return await rentalsRepository.createRental({ customer_id, film_id });
}
