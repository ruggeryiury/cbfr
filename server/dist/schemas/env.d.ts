import z from "zod";
export declare const envKeys: readonly ["NODE_ENV", "HOST", "PORT", "JWT_SECRET", "JWT_ENCODING", "HCAPTCHA_SECRET", "CLIENT_URL", "CLIENT_VERIFY", "CLIENT_RESET", "FS_SERVER_ROOT", "FS_FILES_ROOT", "FS_DOTNET", "PROXY", "SMTP_HOST", "SMTP_PORT", "SMTP_SECURE", "SMTP_USERNAME", "SMTP_PASSWORD", "SMTP_FROM", "DISABLE_TOKEN_EXPIRATION", "DISABLE_PASSWORD_VALIDATOR", "DISABLE_CAPTCHA_VALIDATION", "DISABLE_MAIL_SERVICE", "DISABLE_AWS"];
export declare const serverEnvObject: z.ZodObject<{
  NODE_ENV: z.ZodDefault<z.ZodOptional<z.ZodEnum<{
    development: "development";
    production: "production";
  }>>>;
  HOST: z.ZodOptional<z.ZodString>;
  PORT: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
  JWT_SECRET: z.ZodString;
  JWT_ENCODING: z.ZodDefault<z.ZodOptional<z.ZodEnum<{
    hex: "hex";
    base64: "base64";
    base64url: "base64url";
    utf8: "utf8";
  }>>>;
  FS_SERVER_ROOT: z.ZodOptional<z.ZodString>;
  SMTP_HOST: z.ZodString;
  SMTP_PORT: z.ZodInt;
  SMTP_SECURE: z.ZodBoolean;
  SMTP_USERNAME: z.ZodString;
  SMTP_PASSWORD: z.ZodString;
  SMTP_FROM: z.ZodString;
  DISABLE_TOKEN_EXPIRATION: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
  DISABLE_PASSWORD_VALIDATOR: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
  DISABLE_MAIL_SERVICE: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
}, z.core.$strip>;
export type ServerEnvObject = z.infer<typeof serverEnvObject>;
export type ServerEnvObjectKeys = keyof ServerEnvObject;