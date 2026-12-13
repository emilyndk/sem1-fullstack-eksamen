import { db } from "../src/config/db.js";

// bruger left join så vi nemt kan vise film for børn baseret på age rating
// bruger order by release_date så vi kan tage den film med den nyeste release date og have den som featured i hero på forsiden
export async function getAllFilms() {
  const result = await db.query(`
    SELECT
      films.*,
      age_ratings.rating AS age_rating
    FROM films
    LEFT JOIN age_ratings ON films.age_rating_id = age_ratings.id
    ORDER BY release_date DESC
  `);

  return result.rows;
}

export async function getFilmById(id) {
  // bruger LEFT JOIN fordi at et almindeligt JOIN (INNER JOIN) kun henter de rækker hvor der er et match i begge tabeller
  // LEFT JOIN tager alle de rækker fra venstre tabel (den første tabel man nævner altså films i dette tilfælde, det der
  // står til venstre for ordet LEFT JOIN) uanset om der er et match i den højre tabel eller ej
  // (men faktisk kan vi også bruge normalt JOIN (INNER JOIN) fordi vi ved at alle rækker i films har en age rating,
  // så alle rækker i venstre tabel har et match i højre)
  const result = await db.query(
    `SELECT
       films.*,
       age_ratings.rating AS age_rating
     FROM films
     LEFT JOIN age_ratings ON films.age_rating_id = age_ratings.id
     WHERE films.id = $1`,
    [id],
  );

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
       films.img,
       films.trailer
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
       films.img,
       films.trailer
     FROM films
     JOIN films_genres ON films.id = films_genres.film_id
     WHERE films_genres.genre_id = $1`,
    [genreId],
  );

  return result.rows;
}
