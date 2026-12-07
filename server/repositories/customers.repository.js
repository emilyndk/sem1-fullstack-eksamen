import { db } from "../src/config/db.js";

export async function getAllCustomers() {
  const result = await db.query("SELECT * FROM customers");

  return result.rows;
}

export async function getCustomerById(id) {
  const result = await db.query("SELECT * FROM customers WHERE id = $1", [id]);

  if (result.rowCount === 0) {
    return null;
  } else {
    return result.rows[0];
  }
}

export async function createCustomer({
  first_name,
  last_name,
  email,
  username,
}) {
  const result = await db.query(
    `INSERT INTO customers (first_name, last_name, email, username)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [first_name, last_name, email, username],
  );

  return result.rows[0];
}

export async function updateCustomer(id, customer) {
  const query = `
    UPDATE customers 
    SET first_name = $1, last_name = $2, email = $3, username = $4 
    WHERE id = $5 
    RETURNING *;
  `;
  const values = [
    customer.first_name,
    customer.last_name,
    customer.email,
    customer.username,
    id,
  ];

  const result = await db.query(query, values);
  return result.rows[0];
}

export async function deleteCustomer(id) {
  const result = db.query("DELETE FROM customers WHERE id = $1", [id]);

  return result.rows;
}
