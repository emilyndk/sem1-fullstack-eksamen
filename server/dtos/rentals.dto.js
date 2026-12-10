import { z } from "zod";

export const CreateRentalDTO = z.object({
  customer_id: z.coerce
    .number()
    .int("Customer ID must be an integer")
    .positive("Customer ID must be greater than 0"),
  film_id: z.coerce
    .number()
    .int("Film ID must be an integer")
    .positive("Film ID must be greater than 0"),
});

// forklarign af coerce:
// coerce gør at den accepterer både integer og string så længe at string indeholder et tal
// fx accepterer den både 5 og "5", den vil derefter konvertere "5" til en rigtig javascript number altså 5
// derefter tjekker int stadig at tallet er et helt tal
// så coerce konverterer "5.5" til 5.5 og så er den godkendt at .number, men den er ikke godkendt af .int som
// kræver et helt tal uden decimal
