import { z } from "zod";

export const EnvSchema = z.object({
  // Database
  DATABASE_URL: z.string().url(),

  // Auth
  JWT_SECRET: z.string().min(32),
  JWT_EXPIRES_IN: z.string().default("15m"),
  JWT_REFRESH_EXPIRES_IN: z.string().default("7d"),

  // M-Pesa (Daraja API)
  MPESA_CONSUMER_KEY: z.string(),
  MPESA_CONSUMER_SECRET: z.string(),
  MPESA_SHORTCODE: z.string(),
  MPESA_PASSKEY: z.string(),
  MPESA_ENVIRONMENT: z.enum(["sandbox", "production"]).default("sandbox"),

  // Airtel Money
  AIRTEL_CLIENT_ID: z.string().optional(),
  AIRTEL_CLIENT_SECRET: z.string().optional(),

  // WhatsApp Business Cloud API
  WHATSAPP_ACCESS_TOKEN: z.string().optional(),
  WHATSAPP_PHONE_NUMBER_ID: z.string().optional(),
  WHATSAPP_WABA_ID: z.string().optional(),
  WHATSAPP_WEBHOOK_VERIFY_TOKEN: z.string().optional(),

  // Africa's Talking (SMS / Email)
  AT_API_KEY: z.string().optional(),
  AT_USERNAME: z.string().optional(),

  // File Storage (S3-compatible)
  S3_BUCKET: z.string().optional(),
  S3_REGION: z.string().optional(),
  S3_ACCESS_KEY_ID: z.string().optional(),
  S3_SECRET_ACCESS_KEY: z.string().optional(),
  S3_ENDPOINT: z.string().url().optional(), // for Cloudflare R2

  // Redis
  REDIS_URL: z.string().url().default("redis://localhost:6379"),

  // App
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  PORT: z.coerce.number().default(3001),
  FRONTEND_URL: z.string().url().optional(),
});

export type Env = z.infer<typeof EnvSchema>;

let _env: Env;

/** Call once at app startup (e.g., in main.ts). Throws if any required var is missing. */
export const getEnv = (): Env => {
  if (!_env) _env = EnvSchema.parse(process.env);
  return _env;
};
