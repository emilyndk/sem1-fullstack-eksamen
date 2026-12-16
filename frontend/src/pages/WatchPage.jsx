import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import Button from "../components/Button";

const API_URL = "http://localhost:3000";

function WatchPage() {
  const { filmId } = useParams();
  const [film, setFilm] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadFilmDetails() {
      setIsLoading(true);
      setError("");

      try {
        const res = await fetch(`${API_URL}/films/${filmId}`);

        if (!res.ok) {
          throw new Error("Could not load film");
        }

        const filmData = await res.json();
        setFilm(filmData);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    loadFilmDetails();
  }, [filmId]);

  if (error) {
    return (
      <section className="w-full flex-1 flex items-center flex-col justify-center text-text-secondary gap-spacebar-xs px-grid-margin pt-spacebar-medium pb-spacebar-small">
        <p className="text-text-primary text-h2">Something went wrong</p>
        <p className="text-body">{error}</p>
      </section>
    );
  }

  if (isLoading) {
    return (
      <section className="w-full flex-1 flex items-center flex-col justify-center text-text-secondary px-grid-margin pt-spacebar-medium pb-spacebar-small">
        <p className="text-text-primary text-h2">Loading film...</p>
      </section>
    );
  }

  if (!film) {
    return (
      <section className="w-full flex-1 flex items-center flex-col justify-center text-text-secondary gap-spacebar-xs text-h2 pt-spacebar-medium pb-spacebar-small">
        <div className="flex flex-col items-center max-w-md text-center gap-spacebar-xs">
          <p className="text-text-primary">This film doesn't exist</p>
          <p className="text-body">
            We couldn't find the title you're looking for. It may have been
            removed or the link is incorrect.
          </p>
        </div>
        <Button variant="secondary" onClick={() => navigate("/")}>
          Back to catalog
        </Button>
      </section>
    );
  }

  return (
    <section className="fixed inset-0 z-50 bg-black overflow-hidden">
      {/* Overlay øverst med tilbage-knap og filmtitel */}
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center gap-spacebar-small px-grid-margin py-spacebar-small bg-gradient-to-b from-black/80 to-transparent">
        <p
          className="cursor-pointer hover:text-text-logo text-h1 transition-all duration-300 ease-in-out hover:scale-125"
          onClick={() => navigate(-1)}
        >
          ←
        </p>
        <h1 className="text-h2 text-text-primary">{film.title}</h1>
      </div>

      <video
        src={film.video}
        controls
        autoPlay
        className="w-full h-full object-contain"
      />
    </section>
  );
}

export default WatchPage;
