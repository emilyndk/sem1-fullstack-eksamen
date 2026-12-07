import express from "express";
import * as customersController from "../controllers/customers.controller.js";

const router = express.Router();

router.get("/", customersController.getAllCustomers);
router.get("/:id", customersController.getSingleCustomer);
router.post("/", customersController.createCustomer);
router.put("/:id", customersController.updateCustomer);
router.delete("/:id", customersController.deleteCustomer);

export default router;
