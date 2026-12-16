import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import Button from "../components/Button";
import FilmCarousel from "../components/FilmCarousel";

const API_URL = "http://localhost:3000";

function ActorPage() {
  const { actorId } = useParams();
  const navigate = useNavigate();

  const [actor, setActor] = useState(null);
  const [actorFilms, setActorFilms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadActorsAndFilms() {
      setIsLoading(true);
      setError("");

      try {
        const actorRes = await fetch(`${API_URL}/actors/${actorId}`);

        if (actorRes.status === 404) {
          setActor(null);
          setActorFilms([]);
          return;
        }

        if (!actorRes.ok) {
          throw new Error("Could not load actor");
        }

        const actorData = await actorRes.json();
        setActor(actorData);

        const filmsRes = await fetch(`${API_URL}/films/actors/${actorId}`);
        if (!filmsRes.ok) {
          throw new Error("Could not load films for actor");
        }

        const filmsData = await filmsRes.json();
        setActorFilms(filmsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadActorsAndFilms();
  }, [actorId]);

  if (isLoading) {
    return (
      <section className="w-full flex-1 flex items-center flex-col justify-center text-text-secondary px-grid-margin pt-spacebar-medium pb-spacebar-small">
        <p className="text-text-primary text-h2">Loading actor...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="w-full flex-1 flex items-center flex-col justify-center text-text-secondary gap-spacebar-xs px-grid-margin pt-spacebar-medium pb-spacebar-small">
        <p className="text-text-primary text-h2">Something went wrong</p>
        <p className="text-body">{error}</p>
      </section>
    );
  }

  if (!actor) {
    return (
      <section className="w-full flex-1 flex items-center flex-col justify-center text-text-secondary gap-spacebar-xs text-h2 pt-spacebar-medium pb-spacebar-small">
        <div className="flex flex-col items-center max-w-md text-center gap-spacebar-xs">
          <p className="text-text-primary text-h2">This actor doesn't exist</p>
          <p className="text-body">
            We couldn't find the actor you're looking for. They may have been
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
    <section className="w-full flex-1 flex flex-col px-grid-margin pt-spacebar-medium">
      <div className="flex items-stretch gap-spacebar-small">
        {actor.img && (
          <img
            src={actor.img}
            alt={`${actor.first_name} ${actor.last_name}`}
            className="w-md aspect-3/4 object-cover rounded-xl shrink-0"
          />
        )}
        <div className="flex flex-col justify-between gap-spacebar-small flex-1 min-w-0">
          <div className="flex flex-col gap-spacebar-xs">
            <h1 className="text-h1">
              {actor.first_name} {actor.last_name}
            </h1>
            {actor.summary && (
              <p className="text-body max-w-2xl">{actor.summary}</p>
            )}
          </div>
          {actorFilms.length === 0 ? (
            <p className="text-text-secondary">
              No films found for this actor.
            </p>
          ) : (
            <div className="-mx-grid-margin -mb-spacebar-small">
              <FilmCarousel
                title={`Films starring ${actor.first_name} ${actor.last_name}`}
                films={actorFilms}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default ActorPage;
