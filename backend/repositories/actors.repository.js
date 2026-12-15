import { db } from "../src/config/db.js";

// bruges ikke på siden
export async function getAllActors() {
  const result = await db.query(`SELECT * FROM actors;`);
  return result.rows;
}

// bruges ikke på siden
export async function getActorById(actorId) {
  const actor = await db.query(`SELECT * FROM actors WHERE id = $1`, [actorId]);
  return actor.rows[0];
}

// Vises på filmdetaljesiden under sektionen cast
export async function getActorsByFilmId(filmId) {
  const result = await db.query(
    `SELECT
       actors.id,
       actors.first_name,
       actors.last_name,
       actors.img
     FROM actors
     JOIN films_actors ON actors.id = films_actors.actor_id
     WHERE films_actors.film_id = $1`,
    [filmId],
  );
  return result.rows;
}
