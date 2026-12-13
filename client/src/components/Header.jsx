import React from "react";
import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router";

// Header beder om 2 props, searchText og setSearchText som den skal bruge til at bestemme hvad der skal vises i søgefeltet
function Header({ searchText, setSearchText }) {
  // bruger useState til at tjekke om søgefeltet er åbent. Som default er den lukket, altså false. isOpen er false
  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();

  // isOpen skal sættes til false når url'en er alt andet end / altså når brugeren ik er på forsiden mere
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== "/") {
      setIsOpen(false);
      setSearchText("");
    }
  }, [location.pathname]);

  // isOpen skal også sættes false når man klikker på logoet. vi har brug for denne funktion da vi gerne vil lukke
  // søgefeltet når vi klikker på logoet selvom logoet tager en til forsiden hvilket har urlen /
  function closeSarch() {
    setIsOpen(false);
    setSearchText("");
  }

  // når der klikkes på søgefeltet kaldes denne funktion
  function handleSearchClick() {
    // isOpen opdateres til at være true
    setIsOpen(true);
    // tag brugeren hen til forsiden
    navigate("/");
  }

  return (
    <>
      <header className="flex w-full top-0 fixed px-8 pt-4 pb-6 items-center justify-between z-50 bg-gradient-to-b from-black/80 via-black/40 to-transparent">
        {/* logo */}
        <Link
          onClick={closeSarch}
          to="/"
          className="text-text-logo text-h1 font-black"
        >
          FRENT
        </Link>

        {/* søgning og profil ikon */}
        <div className="flex items-center gap-8">
          {/* søgning */}
          {/* når man klikker på div'en kaldes handleSearchClick funktionen og isOpen sættes til true */}
          <div
            onClick={handleSearchClick}
            className={`flex items-center rounded-full transition-all duration-300 overflow-hidden ${
              isOpen
                ? "w-64 bg-surface border border-border-primary px-4 py-1.5"
                : "w-10 h-10 justify-center bg-transparent border border-transparent cursor-pointer"
            }`}
          >
            <img
              src="/svg/search.svg"
              alt="Search icon"
              className={`shrink-0 transition-all duration-300 ${
                isOpen ? "w-5 h-5" : "w-8 h-8"
              }`}
            />

            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search by title or plot..."
              className={`bg-transparent text-text-primary placeholder:text-text-secondary text-body focus:outline-none duration-300 transition-all ${
                isOpen
                  ? "w-full ml-3 opacity-100"
                  : "w-0 opacity-0 pointer-events-none"
              }`}
            />
          </div>
          {/* profile icon */}
          <Link to="/profile">
            <img
              className="cursor-pointer w-9 h-9"
              src="/svg/profile.svg"
              alt="Profile icon"
            />
          </Link>{" "}
        </div>
      </header>
    </>
  );
}

export default Header;
