// components/FilmRow.jsx
import React from "react";
import FilmCard from "./FilmCard";

function FilmCarousel({ title, films }) {
  if (!films || films.length === 0) {
    return null;
  }

  return (
    <div>
      <h2 className="text-text-primary text-h2 px-grid-margin">{title}</h2>
      <div className="flex flex-nowrap gap-4 overflow-x-auto py-spacebar-small pl-grid-margin pr-grid-margin no-scrollbar">
        {films.map((film) => (
          <FilmCard key={film.id} film={film} />
        ))}
      </div>
    </div>
  );
}

export default FilmCarousel;
