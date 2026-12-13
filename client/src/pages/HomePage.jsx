import React, { useState, useEffect } from "react";
import { useOutletContext, useNavigate } from "react-router";
import FilmCard from "../components/FilmCard";
import Button from "../components/Button";
import FilmCarousel from "../components/FilmCarousel";

const API_URL = "http://localhost:3000";

function HomePage() {
  const { searchText, isSearchOpen } = useOutletContext();
  const navigate = useNavigate();

  const [films, setFilms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // det der står i menuens søgefelt
  // toLowerCase() laver alle bogstaver i en string om til små bogstaver så "JOKER" bliver til "joker"
  const query = searchText.toLowerCase().trim();

  // find filmen med seneste release_date hvilket er nemt da jeg i films.repository.js skrev order by release_date i getAllFilms
  // 0 betyder den første række i films databasen
  const featuredFilm = films[0];

  // find de 8 nyeste film
  // slice() kopierer en del af et array ud i et nyt array uden at ændre det oprindelige array, så den
  // tager de første 8 elementer i films fra række 0-8 og gemmer dem i const newestFilms
  // nemt fordi i films.repository.js i backenden henter den alle films med order by release_date
  const newestFilms = films.slice(0, 8);

  // find film fra før år 1980
  // lav release_date om til et tal så den kan bruge matematik til at regne ud om release_date's værdi er mindre end 1980
  const oldFilms = films.filter(
    (film) => new Date(film.release_date).getFullYear() < 1980,
  );

  // find film med duration under 2 timer
  const shortFilms = films.filter((film) => film.duration < 120);

  // find film for børn
  const kidsFilms = films.filter(
    (film) => film.age_rating === "+0" || film.age_rating === "+7",
  );

  // find film for voksne
  const grownUpFilms = films.filter((film) => film.age_rating === "+18");

  // find film for teens
  const teenFilms = films.filter(
    (film) => film.age_rating === "+12" || film.age_rating === "+15",
  );

  // henter alle film én gang når siden loader
  // det tomme dependency array [] betyder at useEffect kun køres en gang
  // bruger useEffect så vi kan styre hvornår den skal køre funktionen loadFilms som ligger inden i
  useEffect(() => {
    async function loadFilms() {
      try {
        const res = await fetch(`${API_URL}/films`);

        if (!res.ok) {
          throw new Error("Failed to fetch data from the server");
        }

        const filmsData = await res.json();
        setFilms(filmsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadFilms();
  }, []);

  if (error) {
    return (
      <section className="w-full flex-1 flex items-center flex-col justify-center text-text-secondary gap-6 px-grid-margin py-12">
        <div className="flex flex-col items-center max-w-md text-center gap-2">
          <p className="text-text-primary text-h2">Couldn't load films</p>
          <p className="text-body">
            We had trouble connecting to the server ({error}). Please check your
            connection and try again.
          </p>
        </div>
        <Button variant="secondary" onClick={() => window.location.reload()}>
          Try again
        </Button>
      </section>
    );
  }

  if (isLoading) {
    return (
      <p className="text-text-secondary pt-24 px-grid-margin">
        Loading films...
      </p>
    );
  }

  // søgevisning: viser hele kataloget når søgefeltet åbnes og filtrerer på title og summary når man skriver

  if (isSearchOpen) {
    // tjekker om query har indhold, hvis ja skal den filtrere på films, hvis false skal den vise alle films ufiltreret
    const searchResults = query
      ? films.filter((film) => {
          const matchesTitle = film.title.toLowerCase().includes(query);
          const matchesSummary = film.summary.toLowerCase().includes(query);
          return matchesTitle || matchesSummary;
        })
      : films;

    return (
      <section className="pt-spacebar-medium px-grid-margin pb-spacebar-small">
        <h2 className="text-h2 text-text-primary mb-spacebar-small">
          {query ? `Search results for "${searchText}"` : "All films"}
        </h2>

        {searchResults.length === 0 ? (
          <p className="text-text-secondary">No films matched your search.</p>
        ) : (
          <div className="grid grid-cols-4 gap-4">
            {searchResults.map((film) => (
              <FilmCard key={film.id} film={film} className="w-full" />
            ))}
          </div>
        )}
      </section>
    );
  }

  // standardvisning: hero med nyeste film + katalog med kategorier
  return (
    <div>
      {/* bruger && til at tjekke om der ligger en værdi i const'en featuredFilms lige nu, det gør den fordi
        at når HomePage renders første gang (mens isLoading er true) så er films et tomt array [], og så vil værdien af 
        featuredFilm altså film[0] undefined
        det er først når fetch er færdig med at køre at films fyldes med film
        så vi sørger for at det der står efter && kun vises hvis featuredFilm findes */}
      {featuredFilm && (
        <section className="relative w-full h-[70vh] min-h-[460px] mb-10 rounded-b-2xl overflow-hidden">
          <img
            src={featuredFilm.img}
            alt={featuredFilm.title}
            className="w-full h-full object-cover object-center"
          />

          {/* skygge effekt */}
          <div className="absolute inset-0 bg-linear-to-t from-canvas via-canvas/10 to-transparent" />

          {/* title*/}
          <div className="absolute bottom-10 left-grid-margin right-grid-margin max-w-xl space-y-spacebar-small">
            <h1 className="text-h1 text-text-primary uppercase tracking-wide">
              {featuredFilm.title}
            </h1>

            {/* summary*/}
            <p className="text-body text-text-primary line-clamp-4">
              {featuredFilm.summary}
            </p>

            {/* button*/}

            <Button onClick={() => navigate(`/films/${featuredFilm.id}`)}>
              Rent {featuredFilm.price} kr.
            </Button>
          </div>
        </section>
      )}

      {/* karruseller til newestFilms, shortFilms og kidsFilms */}
      <section className="pb-spacebar-small space-y-spacebar-small">
        <FilmCarousel title="Just added" films={newestFilms} />
        <FilmCarousel title="Films shorter than 2 hours" films={shortFilms} />
        <FilmCarousel title="For kids" films={kidsFilms} />
        <FilmCarousel title="Retro picks" films={oldFilms} />
        <FilmCarousel title="For teens" films={teenFilms} />
        {/* der er ingen film med age rating 18+ så den bliver ik vist indtil vi tilføjer en 18+ film */}
        <FilmCarousel title="For grownups" films={grownUpFilms} />
      </section>
    </div>
  );
}

export default HomePage;
