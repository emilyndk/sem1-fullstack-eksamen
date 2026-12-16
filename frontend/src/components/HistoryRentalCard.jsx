import React from "react";
import Button from "../components/Button";
import { useNavigate } from "react-router";

function HistoryRentalCard({ rental }) {
  const navigate = useNavigate();

  function getReturnedAtDate(returnedAt) {
    return new Date(returnedAt).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  return (
    <>
      <div className="rounded-lg bg-canvas border-[0.2px] border-text-secondary/50 flex gap-spacebar-small p-3.5 w-lg max-w-lg">
        <img
          src={rental.film_image}
          alt={rental.film_title}
          className="w-1/2 aspect-video object-cover rounded-md shrink-0"
        />
        <div className="flex flex-col gap-spacebar-small justify-between w-lg">
          <div className="flex flex-col gap-spacebar-xs">
            <h3>{rental.film_title}</h3>
            <p className="text-meta text-text-secondary">
              Returned at: {getReturnedAtDate(rental.returned_at)}
            </p>
          </div>
          <Button
            onClick={() => navigate(`/films/${rental.film_id}`)}
            size="small"
            className="w-s"
            variant="secondary"
          >
            Rent again
          </Button>
        </div>
      </div>
    </>
  );
}

export default HistoryRentalCard;
