import { z } from "zod";

export const newsletterSchema = z.object({
  consent: z.boolean().refine(Boolean,"Consent is required to subscribe."),
  email: z.string().trim().max(254, "Enter an email address under 255 characters.").pipe(z.email("Enter a valid email address.")),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
