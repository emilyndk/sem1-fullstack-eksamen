import { db } from "../src/config/db.js";

export async function getAllGenres() {
  const result = await db.query("SELECT * FROM genres");

  return result.rows;
}

export async function getGenreById(id) {
  const result = await db.query("SELECT * FROM genres WHERE id = $1", [id]);

  // man bruger if-sætning når man vil hente én række, så controlleren kan throw en 404 fejl hvis result ikke findes/er null
  // når der i controller står if (genre) så er genre ligmed result i denne funktion, da genre variablen er sat til at være ligmed outputtet af
  // dene funktion, outputtet er det der står efter return
  if (result.rowCount === 0) {
    return null;
  } else {
    return result.rows[0];
  }
}

export async function getGenresByFilmId(filmId) {
  // forklaring af JOIN
  // lije: vælger hvilke kolonner jeg vil se fra hvilken tabel: jeg vil se id og title fra genres
  // linje 2: jeg limer films_genres på genres tabellen. ON ... = ... fortæller databasen at jeg vil vælge de rækker fra films_genres hvor
  // - genres.id matcher films_genres.genre_id
  // linke 3: jeg filtrerer så den kun kigger på de rækker hvor at films_genres.film_id matcher det filmId funktionen modtager som argument
  // - når funktionen kaldes
  const result = await db.query(
    `SELECT genres.id, genres.title FROM genres
    JOIN films_genres ON genres.id = films_genres.genre_id
    WHERE films_genres.film_id = $1`,
    [filmId],
  );
  // skriver ikke result.rows[0]; fordi jeg vil have flere rækker, ikke kun 1
  return result.rows;
}
