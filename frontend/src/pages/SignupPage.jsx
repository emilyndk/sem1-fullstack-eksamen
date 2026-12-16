import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import Button from "../components/Button";

const API_URL = "http://localhost:3000";

function SignupPage() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [signupError, setSignupError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSignup(e) {
    e.preventDefault();
    setSignupError("");
    setIsSubmitting(true);

    try {
      const res = await fetch(`${API_URL}/customers`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          first_name: firstName,
          last_name: lastName,
          email,
          username,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setSignupError(
          data.message || data.error || "Could not create account.",
        );
        return;
      }

      const createdCustomer = data.customer || data;
      localStorage.setItem("customerId", String(createdCustomer.id));
      navigate("/profile");
    } catch (err) {
      setSignupError("Could not reach the server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="w-full flex flex-col flex-1 px-grid-margin pb-spacebar-small pt-spacebar-medium justify-center items-center">
      <form
        onSubmit={handleSignup}
        className="flex flex-col gap-spacebar-small max-w-md w-full"
      >
        <div className="flex flex-col gap-spacebar-xs">
          <h1 className="text-h1">Sign up</h1>
          <p>
            Create your fake profile. No password required. This is a school
            project - please don't enter sensitive information.
          </p>
        </div>

        <div className="flex flex-col gap-spacebar-xs">
          <div className="flex gap-spacebar-xs">
            <input
              type="text"
              placeholder="Type your first name..."
              className="w-full bg-surface border border-text-primary rounded-full focus:outline-none px-4 py-3"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Type your last name..."
              className="w-full bg-surface border border-text-primary rounded-full focus:outline-none px-4 py-3"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>

          <input
            type="text"
            placeholder="Type your username..."
            className="bg-surface border border-text-primary rounded-full focus:outline-none px-4 py-3"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="email"
            placeholder="Type your email..."
            className="bg-surface border border-text-primary rounded-full focus:outline-none px-4 py-3"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {signupError && (
            <p className="text-meta text-text-secondary">{signupError}</p>
          )}

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating account..." : "Sign up"}
          </Button>
        </div>

        <div className="flex gap-spacebar-xxs">
          <p>Already have an account?</p>
          <Link to="/login" className="underline font-bold">
            Log in
          </Link>
        </div>
      </form>
    </section>
  );
}

export default SignupPage;
