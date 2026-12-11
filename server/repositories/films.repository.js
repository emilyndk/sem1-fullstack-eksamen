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
// vises på actor siden og henter alle film, som en bestemt actor medvirker i
// vises også på forsiden i kataloget når man søger på actor
export async function getFilmsByActorId(actorId) {
  const result = await db.query(
    `SELECT
       films.id,
       films.title,
       films.img
     FROM films
     JOIN films_actors ON films.id = films_actors.film_id
     WHERE films_actors.actor_id = $1`,
    [actorId],
  );

  return result.rows;
}

// vises på forsiden i kataloget når man søger efter en genre
export async function getFilmsByGenreId(genreId) {
  const result = await db.query(
    `SELECT
       films.id,
       films.title,
       films.img
     FROM films
     JOIN films_genres ON films.id = films_genres.film_id
     WHERE films_genres.genre_id = $1`,
    [genreId],
  );

  return result.rows;
}
