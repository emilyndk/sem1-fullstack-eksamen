import express from "express";
import cors from "cors";
import genresRouter from "./routers/genres.router.js";
import ageratingsRouter from "./routers/ageratings.router.js";
import actorsRouter from "./routers/actors.router.js";
import filmsRouter from "./routers/films.router.js";
import customersRouter from "./routers/customers.router.js";
import rentalsRouter from "./routers/rentals.router.js";
import errorHandler from "./errorhandling/errorhandler.js";

const app = express();

app.use(express.json());
// cors gør så den tillader kald fra client på en anden port
app.use(cors());

app.use("/genres", genresRouter);
app.use("/ageratings", ageratingsRouter);
app.use("/customers", customersRouter);
app.use("/actors", actorsRouter);
app.use("/rentals", rentalsRouter);
app.use("/films", filmsRouter);

// error handler
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Filmudlejning API kører på http://localhost:${PORT}`);
});
