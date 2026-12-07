import { z } from "zod";

export const CreateCustomerDTO = z.object({
  first_name: z.string().trim().min(1, "Name is required"),
  last_name: z.string().trim().min(1, "Last name is required"),
  email: z.email("Indtast en gyldig mailadresse med @").trim(),
  username: z.string().trim().min(3, "Brugernavn skal være mindst 3 tegn"),
});

export const UpdateCustomerDTO = CreateCustomerDTO.partial();
