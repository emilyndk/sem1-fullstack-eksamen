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

  const [rentError, setRentError] = useState("");
  const [isRented, setIsRented] = useState(false);
  // isRenting skal kun være true mens post requesten fetch er igang, det gør bare at kanppen bliver disabled mens
  // den er ved at fetche fra rentals, det er ligesom isLoading
  const [isRenting, setIsRenting] = useState(false);

  useEffect(() => {
    async function loadFilmDetails() {
      setIsLoading(true);
      setError("");
      setIsRented(false);

      try {
        const [filmRes, castRes, genresRes] = await Promise.all([
          fetch(`${API_URL}/films/${filmId}`),
          fetch(`${API_URL}/actors/films/${filmId}`),
          fetch(`${API_URL}/genres/films/${filmId}`),
        ]);

        if (filmRes.status === 404) {
          setFilm(null);
          return;
        }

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

        const customerId = localStorage.getItem("customerId");
        // tjekker om brugeren er logget ind
        if (customerId) {
          // laver en const rentalsRes som er ligmed resltatet af fetch. vi fetcher rentals by customerId altså
          // det samme id som er i localstorage
          const rentalsRes = await fetch(
            `${API_URL}/rentals/customers/${customerId}`,
          );
          // tjekker at responset er ok og ik har fejl
          if (rentalsRes.ok) {
            const rentalsData = await rentalsRes.json();
            const hasActiveRental = rentalsData.active.some(
              (rental) => Number(rental.film_id) === Number(filmId),
            );
            setIsRented(hasActiveRental);
          }
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    loadFilmDetails();
  }, [filmId]);

  async function handleRentClick() {
    setRentError("");
    const customerId = localStorage.getItem("customerId");
    setIsRented(false);

    // hvis brugeren ikke er logget ind skal den redirect til login og sende state med, så
    // når brugeren har logget ind sender login knappen brugeren tilbage til denne her side
    if (!customerId) {
      navigate("/login", {
        state: { from: `/films/${filmId}` },
      });
      return;
    }
    // mens den prøver at fetche skal isRenting være true så kanppen Rent bliver disabled så brugeren ikke kan spam-klikke knappen mens
    // den arbejder
    setIsRenting(true);

    try {
      const res = await fetch(`${API_URL}/rentals`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer_id: Number(customerId),
          film_id: Number(filmId),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Could not rent film.");
      }
      // når setIsRented er true betyder det så at rental_at kolonnen får en værdi
      setIsRented(true);
    } catch (err) {
      setRentError(err.message);
    } finally {
      setIsRenting(false);
    }
  }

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
              {/* on click skal button input ændres til watch.
                altså knappen skal først ændre input fra rent til watch men først skal den faktisk tjekke om useren er logget ind og 
                hvis ik så skal denne knap linkes til login og når useren er logget ind så skal useren sendes til profile
                men hvis useren var logget ind da de klikkede rent så skal den tjekke om useren gerne må leje denne film altså den
                skal tjekke at brugeren har max 4 active rentals i forvejen og den skal også tjekke om denne film allerede er del af userens
                active rentals for de må ikke leje en film de allerede er igang med at leje.
                hvis useren gerne må leje filmen så skal knappens input ændres fra rent til watch
                og når useren klikker watch skal den navigere til watch siden 
                og efter 24 timer når filmen automatisk returneres og ik længere er active så skal watch knappen ændres til rent
                og hvis useren er inde på watch siden så skal der komme en besked frem hvor der står den er udløbet */}

              {/* her skal vi tjekke om brugerne er logget ind
                hvis ja, opret rental
                hvis nej, send bruger til login MED state så brugeren kan komme tilbage herhen efter */}

              {isRented ? (
                <Button
                  onClick={() => navigate(`/watch/${filmId}`)}
                  className="w-fit"
                >
                  Watch
                </Button>
              ) : (
                <Button
                  onClick={handleRentClick}
                  disabled={isRenting}
                  className="w-fit"
                >
                  {isRenting ? "Renting..." : `Rent ${film.price} kr.`}
                </Button>
              )}

              {rentError && <p>{rentError}</p>}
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
