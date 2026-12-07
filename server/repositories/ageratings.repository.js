import { db } from "../src/config/db.js";

export async function getAllAgeratings() {
  const result = await db.query("SELECT * FROM age_ratings");

  return result.rows;
}

export async function getAgeratingById(id) {
  const result = await db.query("SELECT * FROM age_ratings WHERE id = $1", [
    id,
  ]);

  if (result.rowCount === 0) {
    return null;
  } else {
    return result.rows[0];
  }
}
