import { db } from "../src/config/db.js";

export async function getAllGenres() {
  const result = await db.query("SELECT * FROM genres");

  return result.rows;
}

export async function getGenreById(id) {
  const result = await db.query("SELECT * FROM genres WHERE id = $1", [id]);

  if (result.rowCount === 0) {
    return null;
  } else {
    return result.rows[0];
  }
}
