import React from "react";
import { Link } from "react-router";

function FilmCard({ film }) {
  return (
    <Link
      to={`/films/${film.id}`}
      className={
        "group relative block shrink-0 w-72 rounded-lg overflow-hidden bg-surface transition-transform duration-300 hover:scale-102 hover:z-10 hover:outline-2 hover:outline-action-primary"
      }
    >
      <img
        src={film.img}
        alt={film.title}
        className="w-full aspect-video object-cover block"
      />
    </Link>
  );
}

export default FilmCard;
