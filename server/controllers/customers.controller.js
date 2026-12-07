import * as customersRepository from "../repositories/customers.repository.js";
// import HTTPError from "../errorhandling/HTTPError.js";

export async function getAllCustomers(req, res) {
  const allCustomers = await customersRepositoryRepository.getAllCustomers();
  res.json(allCustomers);
}

export async function getSingleCustomer(req, res) {
  const { id } = req.params;

  const customer = await customersRepository.getCustomerById(id);

  if (customer) {
    return res.status(200).json(customer);
  }

  // throw new HTTPError(404, "Age rating does not exist");
}
