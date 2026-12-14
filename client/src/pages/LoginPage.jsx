import React from "react";
import { Link, useNavigate } from "react-router";
import { useEffect, useState } from "react";

const API_URL = "http://localhost:3000";

function LoginPage() {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCustomers() {
      try {
        const res = await fetch(`${API_URL}/customers`);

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

    loadCustomers();
  }, []);

  return <></>;
}

export default LoginPage;
