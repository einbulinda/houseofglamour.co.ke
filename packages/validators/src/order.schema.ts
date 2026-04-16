import { z } from "zod";

export const OrderItemSchema = z.object({
  productId: z.string().uuid(),
  variantId: z.string().uuid().optional(),
  quantity: z.number().int().min(1),
  unitPrice: z.number().min(0),
  discount: z.number().min(0).default(0),
});

export const ShippingAddressSchema = z.object({
  line1: z.string().min(1),
  line2: z.string().optional(),
  city: z.string().min(1),
  county: z.string().min(1),
  postalCode: z.string().optional(),
});

export const CreateOrderSchema = z.object({
  customerId: z.string().uuid().optional(),
  storeId: z.string().uuid(),
  channel: z.enum(["ONLINE", "POS"]),
  items: z.array(OrderItemSchema).min(1),
  shippingAddress: ShippingAddressSchema.optional(),
  notes: z.string().max(500).optional(),
});

export const UpdateOrderStatusSchema = z.object({
  status: z.enum([
    "PENDING",
    "CONFIRMED",
    "PROCESSING",
    "SHIPPED",
    "DELIVERED",
    "CANCELLED",
    "REFUNDED",
  ]),
});

export type CreateOrderInput = z.infer<typeof CreateOrderSchema>;
export type UpdateOrderStatusInput = z.infer<typeof UpdateOrderStatusSchema>;
