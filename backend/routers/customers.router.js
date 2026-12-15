import express from "express";
import * as customersController from "../controllers/customers.controller.js";

const router = express.Router();

router.get("/", customersController.getAllCustomers);
router.get("/:id", customersController.getSingleCustomer);
router.post("/", customersController.createCustomer);

// vi tilføjer nok ikke en slet profil knap på siden, men det er godt at have til test i bruno
router.delete("/:id", customersController.deleteCustomer);
// bruges ikke på siden
router.put("/:id", customersController.updateCustomer);

export default router;
