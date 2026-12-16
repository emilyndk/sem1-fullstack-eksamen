import React from "react";
import Button from "../components/Button";
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import ActiveRentalCard from "../components/ActiveRentalCard";
import HistoryRentalCard from "../components/HistoryRentalCard";

const API_URL = "http://localhost:3000";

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
          <div className="flex justify-between ">
            <div className="flex flex-col gap-spacebar-xxs">
              <p>
                {customer.first_name} {customer.last_name}
              </p>
              <p>{customer.email}</p>
            </div>
            <Button variant="secondary" onClick={handleLogout}>
              Log out
            </Button>
          </div>

          <div className="flex flex-col gap-spacebar-small">
            <div className="flex flex-col gap-spacebar-small ">
              <div className="flex flex-col gap-spacebar-xs">
                <h1>{`Active rentals (${rentals.active.length} / 5)`}</h1>
                <p className="text-text-secondary">
                  You can have up to 5 active rentals at a time. Each rental is
                  automatically returned after 24 hours.
                </p>
              </div>

              {rentals.active.length > 0 ? (
                <div className="flex flex-wrap gap-spacebar-small">
                  {rentals.active.map((rental) => (
                    <ActiveRentalCard key={rental.id} rental={rental} />
                  ))}
                </div>
              ) : (
                <>
                  <p className="text-text-primary pt-spacebar-small pb-spacebar-xs">
                    You have no rentals
                  </p>
                  <Button
                    className="w-fit"
                    onClick={() => navigate("/")}
                    variant="secondary"
                  >
                    Find films to rent
                  </Button>
                </>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-spacebar-small">
            <div className="flex flex-col gap-spacebar-small ">
              <h1>History</h1>
              {rentals.history.length > 0 ? (
                <div className="flex flex-wrap gap-spacebar-small">
                  {rentals.history.map((rental) => (
                    <HistoryRentalCard key={rental.id} rental={rental} />
                  ))}
                </div>
              ) : (
                <p className="text-text-primary">
                  No rental hsitory yet. Expired rentals will appear here once
                  their 24 hour period ends.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ProfilePage;
