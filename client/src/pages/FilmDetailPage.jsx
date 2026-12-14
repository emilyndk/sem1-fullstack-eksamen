import React, { useEffect, useState } from "react";
import ActorCard from "../components/ActorCard";
import { useOutletContext, useParams, Link, useNavigate } from "react-router";
import Button from "../components/Button";

const API_URL = "http://localhost:3000";

function FilmDetailPage() {
  // trækker værdien af filmId ud fra addressefeltet
  // useParams() returnerer et objekt med alle URL-parametre fx { filmId: "1" }
  // det er i App.jsx at jeg har defineret filmId da jeg skrev: <Route path="/films/:filmId" element={<FilmDetailPage />} />
  const { filmId } = useParams();
  const [film, setFilm] = useState(null);
  const [cast, setCast] = useState([]);
  const [genres, setGenres] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadFilmDetails() {
      setIsLoading(true);
      setError("");
      try {
        const [filmRes, castRes, genresRes] = await Promise.all([
          fetch(`${API_URL}/films/${filmId}`),
          fetch(`${API_URL}/actors/films/${filmId}`),
          fetch(`${API_URL}/genres/films/${filmId}`),
        ]);

        if (!filmRes.ok) {
          throw new Error("Could not load film");
        }

        if (!castRes.ok) {
          throw new Error("Could not load cast");
        }
        if (!genresRes.ok) {
          throw new Error("Could not load genres");
        }

        const filmData = await filmRes.json();
        const castData = await castRes.json();
        const genresData = await genresRes.json();

        setFilm(filmData);
        setCast(castData);
        setGenres(genresData);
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
      <>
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
      </>
    );
  }
  // vis kun 3 genres
  const visibleGenres = genres
    .slice(0, 3)
    .map((genre) => genre.title)
    .join(", ");

  return (
    <>
      <section className="w-full flex flex-col  px-grid-margin pb-spacebar-small pt-spacebar-medium">
        {/* film title, summary, img, genre, button, language, age rating, duration */}
        <section className="flex items-stretch justify-between gap-spacebar-large pb-spacebar-large">
          {/* venstre del: title, summary, genre, language, age rating, duration */}
          <div className="flex flex-col justify-between gap-spacebar-small flex-1 max-w-2xl">
            <div className="flex flex-col gap-spacebar-small">
              <div className="flex flex-col gap-spacebar-xxs">
                {/* film title */}
                <h1 className="text-h1">{film.title}</h1>
                {/* genres */}
                <div className="flex flex-row gap-1 text-text-secondary text-meta">
                  <p className="font-bold">Genre:</p>
                  <p>{visibleGenres}</p>
                </div>
              </div>
              {/* summary */}
              <p className="text-body">{film.summary}</p>
            </div>

            <div className="flex flex-col gap-spacebar-xs">
              {/* language, release year, duration, age rating */}
              <div className="flex items-center gap-spacebar-xxs text-text-secondary text-meta">
                <div className="flex gap-1">
                  <p className="font-bold">Language:</p>
                  <p>{film.language}</p>
                </div>
                <p>{new Date(film.release_date).getFullYear()}</p>
                <p>{film.duration} min</p>
                <p>{film.age_rating}</p>
              </div>
              {/* on click skal button input ændres til watch. altså knappen skal først ændre input fra rent til watch men først skal den faktisk tjekke om useren er logget ind og hvis ik så skal denne knap linkes til login og når useren er logget ind så skal useren sendes til profile
men hvis useren var logget ind da de klikkede rent så skal den tjekke om useren gerne må leje denne film altså den
skal tjekke at brugeren har max 4 active rentals i forvejen og den skal også tjekke om denne film allerede er del af userens
active rentals for de må ikke leje en film de allerede er igang med at leje.
hvis useren gerne må leje filmen så skal knappens input ændres fra rent til watch
og når useren klikker
watch skal den navigere til watch siden
og efter 24 timer når filmen automatisk returneres og ik længere er active så skal watch knappen ændres til rent
og hvis useren er inde på watch siden så skal der komme en besked frem hvor der står den er udløbet */}
              <Button onClick="" className="w-fit">
                Rent {film.price} kr.
              </Button>
            </div>
          </div>

          {/* img */}
          <img
            src={film.img}
            alt={film.title}
            className="object-cover aspect-video w-full max-w-xl rounded-xl h-fit shrink-0"
          />
        </section>
        <div className="flex flex-col gap-spacebar-small">
          {/* cast */}
          <section className="flex flex-col gap-spacebar-small">
            <h2 className="text-h2">Cast</h2>
            <div className="flex flex-row gap-8 overflow-x-auto">
              {cast.map((actor) => (
                <ActorCard key={actor.id} actor={actor} />
              ))}
            </div>
          </section>

          {/* trailer */}
          <section className="flex flex-col gap-spacebar-small">
            <h2 className="text-h2">Trailer</h2>
            {/* det efter ? vises hvis filmen har en værdi i trailer kolonnen i db, ellers vises det efter : */}
            {film.trailer ? (
              <div className="aspect-video w-full max-w-2xl rounded-lg overflow-hidden bg-surface border border-border-secondary">
                <iframe
                  src={film.trailer}
                  title={`${film.title} trailer`}
                  className="w-full h-full"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="relative aspect-video bg-surface rounded-lg w-72 overflow-hidden border border-border-secondary">
                {film.img && (
                  <img
                    src={film.img}
                    alt={`${film.title} trailer preview`}
                    className="w-full h-full object-cover opacity-70"
                  />
                )}
              </div>
            )}
          </section>
        </div>
      </section>
    </>
  );
}

export default FilmDetailPage;
