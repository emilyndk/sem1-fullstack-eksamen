import React from "react";
import { useNavigate } from "react-router";
import Button from "../components/Button";

function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <>
      <section className="w-full flex-1 flex items-center flex-col justify-center text-text-secondary gap-6 text-h2 py-12">
        <div className="flex flex-col items-center max-w-md text-center gap-2">
          <p className="text-text-primary">This page doesn't exist</p>
          <p className="text-body">
            Looks like this link leads nowhere. Head back to the catalog to find
            something to watch.
          </p>
        </div>
        <Button variant="secondary" onClick={() => navigate("/")}>
          Back to catalog
        </Button>
      </section>
    </>
  );
}

export default NotFoundPage;
