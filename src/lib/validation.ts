import { z } from "zod";

const required = (label: string) => z.string().trim().min(1, `${label} is required`);
const email = z.string().trim().email("Enter a valid email address");

export const appointmentSchema = z.object({
  name: required("Full name"),
  email,
  phone: required("Phone number"),
  service: z.string().trim().min(1, "Select a service")
});
