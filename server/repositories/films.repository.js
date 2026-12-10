import { db } from "../src/config/db.js";

export async function getAllFilms() {
  const result = await db.query("SELECT * FROM films");

  return result.rows;
}

export async function getFilmById(id) {
  const result = await db.query("SELECT * FROM films WHERE id = $1", [id]);

  if (result.rowCount === 0) {
    return null;
  } else {
    return result.rows[0];
  }
}
