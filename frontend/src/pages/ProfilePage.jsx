import React from "react";
import Button from "../components/Button";
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";

const API_URL = "http://localhost:300";

function ProfilePage() {
  const navigate = useNavigate();
  const customerId = localStorage.getItem("customerId");
  const [error, setError] = useState("");
  const [customer, setCustomer] = useState(null);
  const [rentals, setRentals] = useState({ active: [], history: [] });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const customerId = localStorage.getItem("customerId");

    async function loadProfileData() {
      setIsLoading(true);
      setError("");

      try {
        const [customerRes, rentalsRes] = await Promise.all([
          fetch(`${API_URL}/customers/${customerId}`),
          fetch(`${API_URL}/rentals/customers/${customerId}`),
        ]);

        if (!customerRes.ok) {
          throw new Error("Could not load customer profile.");
        }

        if (!rentalsRes.ok) {
          throw new Error("Could not load rentals.");
        }

        const customerData = await customerRes.json();
        const rentalsData = await rentalsRes.json();

        setCustomer(customerData);
        setRentals(rentalsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadProfileData();
  }, [navigate]);

  function handleLogout() {
    localStorage.removeItem("customerId");
    navigate("/");
  }

  if (isLoading) {
    return (
      <>
        <section className="w-full flex-1 flex items-center flex-col justify-center text-text-secondary px-grid-margin pt-spacebar-medium pb-spacebar-small">
          <p className="text-text-primary text-h2">Loading profile...</p>
        </section>
      </>
    );
  }

  if (error) {
    return (
      <>
        <section className="w-full flex-1 flex items-center flex-col justify-center text-text-secondary gap-spacebar-xs px-grid-margin pt-spacebar-medium pb-spacebar-small">
          <p className="text-text-primary text-h2">Something went wrong</p>
          <p className="text-body">{error}</p>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="w-full flex flex-col flex-1  px-grid-margin pb-spacebar-small pt-spacebar-medium">
        <div className="flex flex-col gap-spacebar-medium">
          <div className="flex justify-between">
            <div className="flex flex-col gap-spacebar-xxs text-body">
              <p>{customer.first_name} customer.last_name</p>
              <p>customer.email</p>
            </div>
            <Button variant="secondary" onClick={handleLogout}>
              Log out
            </Button>
          </div>

          <div className="flex flex-col gap-spacebar-xs">
            <h1>Active rentals</h1>
            <p className="text-text-secondary text-body">
              You can have up to 5 active rentals at a time. Each rental is
              autmatically returned after 24 hours.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default ProfilePage;
