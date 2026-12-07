import * as customersRepository from "../repositories/customers.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";
import { UpdateCustomerDTO, CreateCustomerDTO } from "../dtos/customers.dto.js";

export async function getAllCustomers(req, res) {
  const allCustomers = await customersRepository.getAllCustomers();
  res.json(allCustomers);
}

export async function getSingleCustomer(req, res) {
  const { id } = req.params;

  const customer = await customersRepository.getCustomerById(id);

  if (customer) {
    return res.status(200).json(customer);
  }

  throw new HTTPError(404, "Customer does not exist");
}

export async function createCustomer(req, res) {
  const data = req.body;
  const customerData = CreateCustomerDTO.parse(data);

  const newCustomer = await customersRepository.createCustomer(customerData);
  return res.status(201).json(newCustomer);
}

export async function updateCustomer(req, res) {
  const { id } = req.params;
  const customerData = UpdateCustomerDTO.parse(req.body);

  const updatedCustomer = await customersRepository.updateCustomer(
    id,
    customerData,
  );

  if (!updatedCustomer) {
    throw new HTTPError(404, "Customer does not exist");
  }

  return res.status(200).json(updatedCustomer);
}

export async function deleteCustomer(req, res) {
  const { id } = req.params;
  const deleted = customersRepository.deleteCustomer(id);

  if (!deleted) {
    throw new HTTPError(404, "Customer does not exist");
  }

  return res.status(200).json({
    message: "Customer was deleted",
  });
}
