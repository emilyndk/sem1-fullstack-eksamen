import React from "react";
import Button from "../components/Button";
import { useNavigate } from "react-router";

function RentalCard({ rental }) {
  const navigate = useNavigate();

  function formatDate(dateString) {
    if (!dateString) return "";

    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  return (
    <>
      <div className="rounded-lg bg-canvas border border-text-primary flex gap-spacebar-small p-3.5 w-lg">
        <img
          src={rental.film_image}
          alt={rental.film_title}
          className="w-1/2 aspect-video object-cover rounded-md shrink-0"
        />
        <div className="flex flex-col gap-spacebar-small justify-between">
          <div className="flex flex-col gap-spacebar-xs">
            <h3>{rental.film_title}</h3>
            <p className="text-meta text-text-secondary">
              Expires {formatDate(rental.due_at)}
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

export default RentalCard;
