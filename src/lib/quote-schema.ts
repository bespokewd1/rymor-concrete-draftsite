import { z } from "zod";

export const projectTypes = [
  "Driveway",
  "Garage",
  "Concrete Steps",
  "Sidewalk / Curb / Ramp",
  "Commercial Slab",
  "Concrete Removal",
  "Basework",
  "Other",
] as const;

export const quoteSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(30)
    .regex(/^[0-9+()\-.\s]+$/, "Please use only numbers and standard phone characters."),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  projectType: z.enum(projectTypes, "Please choose a project type."),
  projectLocation: z.string().trim().min(2, "Please enter the project location.").max(120),
  projectDetails: z
    .string()
    .trim()
    .min(10, "Please share a few details about your project.")
    .max(2000, "Please keep project details under 2,000 characters."),
  preferredContact: z.enum(["Phone", "Email"]),
  website: z.string().max(0).optional(),
});

export type QuoteFormValues = z.infer<typeof quoteSchema>;
