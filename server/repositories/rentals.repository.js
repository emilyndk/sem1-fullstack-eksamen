import { db } from "../src/config/db.js";

export async function getAllRentals() {
  const result = await db.query("SELECT * FROM rentals");

  return result.rows;
}

export async function getRentalById(id) {
  const result = await db.query("SELECT * FROM rentals WHERE id = $1", [id]);

  if (result.rowCount === 0) {
    return null;
  } else {
    return result.rows[0];
  }
}

// vi tager kun imod customer_id og film_id når brugeren klikker på rent, og vi ved at så snart brugeren klikker rent,
// så skal returned_at være NULL.
// rental_at og due_at skal bare bruge deres default værdier som jeg har sat i databasen altså TIMPESTAMPTZ og TIMESTAMPTZ + 24hr
export async function createRental({ customer_id, film_id }) {
  const result = await db.query(
    `INSERT INTO rentals (customer_id, film_id, returned_at)
     VALUES ($1, $2, NULL)
     RETURNING *`,
    [customer_id, film_id],
  );
  return result.rows[0];
}

// når der er gået 24 timer skal returned_at have samme værdi som due_at's værdi som er now
// (eller efter now da den først tjekker klokken når brugeren faktisk klikker på noget igen)
// det skal den gøre på den rental der har det aktuelle customer_id (som vi her får i parametret fra controller), OG
// denne rental skal også have værdien NULL i returned_at, OG denne rental skal også have værdien (nuværende tidspunkt) på due_at
export async function returnExpiredRentals(customerId) {
  const result = await db.query(
    `UPDATE rentals
     SET returned_at = due_at
     WHERE customer_id = $1
       AND returned_at IS NULL
       AND due_at <= NOW()
     RETURNING *`,
    [customerId],
  );
  return result.rows;
}

// i history skal vi vise den aktuelle customer's tidligere rentals
// hvorfor skal vi ikke siger WHERE returned_at IS ?? idk noget med not null altså hvordan ved den at det her er de inaktive
// - Den ved det faktisk først i service fordi getRentalsByCustomerId henter alle rentals for kunden —
// både de aktive (returned_at IS NULL) og historikken (returned_at IS NOT NULL) — i ét kald.
export async function getRentalsByCustomerId(customerId) {
  const result = await db.query(
    `SELECT
       rentals.*,
       films.title AS film_title,
       films.img AS film_image,
       customers.first_name,
       customers.last_name
     FROM rentals
     JOIN films ON rentals.film_id = films.id
     JOIN customers ON rentals.customer_id = customers.id
     WHERE rentals.customer_id = $1
     ORDER BY rentals.rental_at DESC`,
    [customerId],
  );
  return result.rows;
}

// i active rentals skal vi vise den aktuelle customer's aktive rentals
// forskellen mellem de inaktive og aktive rentals er at de aktive rentals har NULL værdi i returned_at, da den
// endnu ikke er returneret
export async function getActiveRentalsByCustomerId(customerId) {
  const result = await db.query(
    `SELECT * FROM rentals
     WHERE customer_id = $1
       AND returned_at IS NULL`,
    [customerId],
  );
  return result.rows;
}

// bruges ikke på siden, en bruger skal ikke kunne opdatere en rental
export async function updateRental(id, rental) {
  const query = `
    UPDATE rentals 
    SET customer_id = $1, film_id = $2, rental_at = $3, due_at = $4, returned_at = $5 
    WHERE id = $6 
    RETURNING *;
  `;
  const values = [
    rental.customer_id,
    rental.film_id,
    rental.rental_at,
    rental.due_at,
    rental.returned_at,
    id,
  ];
  const result = await db.query(query, values);
  return result.rows[0];
}

// bruges ikke på siden, en bruger skal ikke kunne slette en rental
export async function deleteRental(id) {
  const result = await db.query(
    "DELETE FROM rentals WHERE id = $1 RETURNING *",
    [id],
  );
  if (result.rowCount === 0) {
    return null;
  }
  return result.rows[0];
}
