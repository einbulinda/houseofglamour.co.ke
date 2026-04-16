import { z } from "zod";

/** Kenyan phone numbers — normalised to 2547XXXXXXXX format by @hog/utils normalizePhone */
const phoneSchema = z
  .string()
  .regex(/^(\+?254|0)[17]\d{8}$/, "Enter a valid Kenyan phone number");

export const CreateCustomerSchema = z.object({
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  email: z.string().email().optional(),
  phone: phoneSchema,
  isGuest: z.boolean().default(false),
});

export const UpdateCustomerSchema = CreateCustomerSchema.partial();

export const CustomerAddressSchema = z.object({
  label: z.string().min(1).max(50),
  addressLine1: z.string().min(1).max(200),
  addressLine2: z.string().max(200).optional(),
  city: z.string().min(1).max(100),
  county: z.string().min(1).max(100),
  postalCode: z.string().max(20).optional(),
  isDefault: z.boolean().default(false),
});

export type CreateCustomerInput = z.infer<typeof CreateCustomerSchema>;
export type UpdateCustomerInput = z.infer<typeof UpdateCustomerSchema>;
export type CustomerAddressInput = z.infer<typeof CustomerAddressSchema>;
