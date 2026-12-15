// errorhandleren er en middleware. hver gang der throwes en error, griber den den og modtager fejlen som err og
// læser pakkens indhold (err.statusCode og err.message)
// og sender et json svar tilbage til klienten

// errorhandler modtager alle fejl ligemeget hvad. HTTPError.js er en skabelon man kan bruge til at bygge en fejl-objekt, (throw new HTTPError)
// men fordi jeg skriver throw så kommer den ind i den her fil som griber den

// HTTPError.js er skabelonen man bruger til at bygge et fejlobjekt med statusCode og message.
// throw sender fejlobjektet ud af funktionen og videre op til Express' fejlhåndtering
import { ZodError } from "zod";

export default (err, req, res, next) => {
  let error = "internal server error";
  let message = err.message || "Something went wrong";
  let statusCode = err.statusCode || 500;

  // Hvis fejlen kommer fra Zod
  if (err instanceof ZodError) {
    // så skal status kode være 400 bad request, da zod validerer data klienten sender og dens formatering
    statusCode = 400;
    error = "bad request";
    // den opdaterer let message til at den skal vise indbygget message hvert issue i err
    // issues er en indbygget ting i zod på err og den bruger map til at loope gennem hvert issue i err og
    // kalder dem midlertidigt for e og laver et nyt array hvor den tager hvert issue's (e)'s message og bruger join til at putte dem ind i
    // en string og separere dem med komma og mellemrum, så det KUN er messages'ne i det nye array
    // dette array ser vi når zod validering slår fejl, så i bruno vil response være nget i stil med:
    // "Customer ID must be greater than 0, Expected number, received nan"
    message = err.issues.map((e) => e.message).join(", ");

    // hvis fejlen kommer fra databasen. 23505 er en PostgreSQL-fejlkode for unique_violation
    // det er fordi vi har sat unique constraints på kolonnerne username og email i db
  } else if (err.code === "23505") {
    statusCode = 409;
    error = "conflict";
    message = "Username or email is already in use";
  } else {
    // Hvis fejlen ikke kommer fra zod tjekker den om det er en 404 eller 400 error og opdaterer let error til at
    // være enten "not found" eller "bad request"
    if (statusCode == 404) {
      error = "not found";
    } else if (statusCode == 400) {
      error = "bad request";
    }
  }
  // JavaScript-objektet bliver lavet om til JSON
  res.status(statusCode).json({
    // jeg opretter et objekt med 3 keys: message, error og statusCode. værdierne er de let variabler jeg har defineret og opdateret i
    // løbet af ovenstående kode
    message: message,
    error: error,
    statusCode: statusCode,
  });
};
