import React from "react";
import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router";

// Header beder om 2 props, searchText og setSearchText som den skal bruge til at bestemme hvad der skal vises i søgefeltet
function Header({ searchText, setSearchText, isSearchOpen, setIsSearchOpen }) {
  // bruger useState til at tjekke om søgefeltet er åbent. Som default er den lukket, altså false. isSearchOpen er false

  const navigate = useNavigate();

  // isSearchOpen skal sættes til false når adressefeltet er alt andet end / altså når brugeren ik er på forsiden mere
  const location = useLocation();
  // bruger useEffect så vi kan køre if-funktionen hver gang addressefeltet ændrer sig ved at sætte [location.pathname] som dependency array
  useEffect(() => {
    if (location.pathname !== "/") {
      setIsSearchOpen(false);
      setSearchText("");
    }
  }, [location.pathname]);

  // isSearchOpen skal også sættes false når man klikker på logoet. vi har brug for denne funktion da vi gerne vil lukke
  // søgefeltet når vi klikker på logoet selvom logoet tager en til forsiden hvilket har urlen /
  // vi kalder closeSearch ved onClick på logoet
  function closeSearch() {
    setIsSearchOpen(false);
    setSearchText("");
  }

  // når der klikkes på søgefeltet kaldes denne funktion
  function handleSearchClick() {
    // isSearchOpen opdateres til at være true
    setIsSearchOpen(true);
    // tag brugeren hen til forsiden
    navigate("/");
    // gør så input får focus / så man kan skrive noget med det samme (ellers skulle man klikke 2 gange)
    document.getElementById("search-input").focus();
  }

  const customerId = localStorage.getItem("customerId");
  return (
    <>
      <header className="flex w-full top-0 fixed px-grid-margin pt-4 pb-6 items-center justify-between z-50 bg-linear-to-b from-black/80 via-black/40 to-transparent">
        {/* logo */}
        <Link
          onClick={closeSearch}
          to="/"
          className="text-text-logo text-h1 font-black"
        >
          FRENT
        </Link>

        {/* søgning og profil ikon */}
        <div className="flex items-center gap-8">
          {/* søgning */}
          {/* når man klikker på div'en kaldes handleSearchClick funktionen og isSearchOpen sættes til true */}
          <div
            onClick={handleSearchClick}
            className={`flex items-center rounded-full transition-all duration-300 overflow-hidden ${
              isSearchOpen
                ? "w-64 bg-surface border border-border-primary px-4 py-1.5"
                : "w-10 h-10 justify-center bg-transparent border border-transparent cursor-pointer"
            }`}
          >
            <img
              src="/svg/search.svg"
              alt="Search icon"
              className={`shrink-0 transition-all duration-300 ${
                isSearchOpen ? "w-5 h-5" : "w-8 h-8"
              }`}
            />

            <input
              type="text"
              id="search-input"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search by title or plot..."
              className={`bg-transparent text-text-primary placeholder:text-text-secondary text-body focus:outline-none duration-300 transition-all ${
                isSearchOpen
                  ? "w-full ml-3 opacity-100"
                  : "w-0 opacity-0 pointer-events-none"
              }`}
            />
          </div>
          {/* profile icon */}
          {/* skal tjekke om localstorage har et customerId hvilket vil sige at brugeren er logget ind
          hvis logget ind, send bruger til profile
          hvis ikke, send bruger til login UDEN at sende state med */}

          {customerId ? (
            <Link to="/profile">
              <img
                className="cursor-pointer w-9 h-9"
                src="/svg/profile.svg"
                alt="Profile icon"
              />
            </Link>
          ) : (
            <Link to="/login">
              <img
                className="cursor-pointer w-9 h-9"
                src="/svg/profile.svg"
                alt="Profile icon"
              />
            </Link>
          )}
        </div>
      </header>
    </>
  );
}

export default Header;
