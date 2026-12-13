import React from "react";
import { Link } from "react-router";

function ActorCard({ actor }) {
  return (
    <div className="flex flex-col gap-spacebar-xxs items-center justify-center">
      <Link
        to={`/actors/${actor.id}`}
        className="group block w-30 h-30 rounded-full bg-surface overflow-hidden"
      >
        {/* vi tjekker først at actoren har et img værdi */}
        {actor.img && (
          <img
            src={actor.img}
            alt={`${actor.first_name} ${actor.last_name}`}
            className="w-30 h-30 rounded-full object-cover transition duration-300 group-hover:brightness-110"
          />
        )}
      </Link>
      <p className="text-body text-center">
        {actor.first_name} {actor.last_name}
      </p>
    </div>
  );
}

export default ActorCard;
