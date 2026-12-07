import express from "express";
import genresRouter from "./routers/genres.router.js";
import ageratingsRouter from "./routers/ageratings.router.js";
import customersRouter from "./routers/customers.router.js";
import errorHandler from "./errorhandling/errorhandler.js";

const app = express();

app.use(express.json());

app.use("/genres", genresRouter);
app.use("/ageratings", ageratingsRouter);
app.use("/customers", customersRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Filmudlejning API kører på http://localhost:${PORT}`);
});

// error handler
app.use(errorHandler);
