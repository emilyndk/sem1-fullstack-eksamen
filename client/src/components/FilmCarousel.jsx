// components/FilmRow.jsx
import React from "react";
import FilmCard from "./FilmCard";

function FilmRow({ title, films }) {
  if (!films || films.length === 0) {
    return null;
  }

  return (
    <div>
      <h2 className="text-text-primary text-h2 mb-2 px-8">{title}</h2>
      <div className="flex flex-nowrap gap-4 overflow-x-auto py-3 pl-8 pr-8 no-scrollbar">
        {films.map((film) => (
          <FilmCard key={film.id} film={film} />
        ))}
      </div>
    </div>
  );
}

export default FilmRow;
