import { Link, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import Button from "../components/Button";

const API_URL = "http://localhost:3000";

function LoginPage() {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [customers, setCustomers] = useState([]);
  const [username, setUsername] = useState("");
  const [loginError, setLoginError] = useState("");
  // redirect til location.state hvor vi kom fra, og hvis vi ikke har sendt state med fra den oprindelige side
  // så tag brugeren til "/profile"
  const redirectTo = location.state?.from || "/profile";

  useEffect(() => {
    async function loadCustomers() {
      setIsLoading(true);
      setError("");
      try {
        const res = await fetch(`${API_URL}/customers`);

        if (!res.ok) {
          throw new Error("Failed to fetch data from the server");
        }

        const customersData = await res.json();
        setCustomers(customersData);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadCustomers();
  }, []);

  function handleLogin(e) {
    e.preventDefault();
    setLoginError("");

    const matchedCustomer = customers.find(
      (customer) => customer.username === username,
    );
    if (!matchedCustomer) {
      setLoginError("No customer found with that username.");
      return;
    }
    localStorage.setItem("customerId", String(matchedCustomer.id));
    navigate(redirectTo);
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

  if (isLoading) {
    return (
      <>
        <section className="w-full flex-1 flex items-center flex-col justify-center text-text-secondary px-grid-margin pt-spacebar-medium pb-spacebar-small">
          <p className="text-text-primary text-h2">Loading customers...</p>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="w-full flex flex-col flex-1  px-grid-margin pb-spacebar-small pt-spacebar-medium justify-center items-center">
        <div className="flex flex-col gap-spacebar-small w-full max-w-xl">
          <div className="flex flex-col gap-spacebar-xs">
            <h1 className="text-h1">Log in</h1>
            <p>
              Enter your username to continue. No password required - enter your
              fake username
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Type your username..."
              className="bg-surface border border-text-primary rounded-full p-2 focus:outline-none px-4 py-3"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            {loginError && (
              <p className="text-meta text-text-secondary">{loginError}</p>
            )}
            <Button onClick={handleLogin}>Log in</Button>
          </div>
          <div className="flex gap-spacebar-xxs">
            <p>Don't have an account?</p>
            <Link to="/signup" className="underline font-bold">
              Sign up
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default LoginPage;
