import { z } from "zod";

export const CreateCustomerDTO = z.object({
  first_name: z.string().trim().min(1, "First name is required"),
  last_name: z.string().trim().min(1, "Last name is required"),
  email: z.email("Please enter a valid email address").trim(),
  username: z.string().trim().min(3, "Username must be at least 3 characters"),
});

export const UpdateCustomerDTO = CreateCustomerDTO.partial();
