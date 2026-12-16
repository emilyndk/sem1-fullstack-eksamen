import React from "react";
import Button from "../components/Button";
import { useNavigate } from "react-router";

function ActiveRentalCard({ rental }) {
  const navigate = useNavigate();

  function getTimeLeft(dueAt) {
    if (!dueAt) return "";

    const diffMs = new Date(dueAt) - Date.now();
    if (diffMs <= 0) return "Expired";

    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

    return `${hours}h ${minutes}m left`;
  }
  return (
    <>
      <div className="rounded-lg bg-surface border-[0.2px] border-text-primary flex gap-spacebar-small p-3.5 w-lg max-w-lg">
        <img
          src={rental.film_image}
          alt={rental.film_title}
          className="w-1/2 aspect-video object-cover rounded-md shrink-0"
        />
        <div className="flex flex-col gap-spacebar-small justify-between w-lg">
          <div className="flex flex-col gap-spacebar-xs">
            <h3>{rental.film_title}</h3>
            <p className="text-meta text-text-secondary">
              Expires in: {getTimeLeft(rental.due_at)}
            </p>
          </div>
          <Button
            onClick={() => navigate(`/films/${rental.film_id}`)}
            size="small"
            className="w-s"
          >
            Watch
          </Button>
        </div>
      </div>
    </>
  );
}

export default ActiveRentalCard;
