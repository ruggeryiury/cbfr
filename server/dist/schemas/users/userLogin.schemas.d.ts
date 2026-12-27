import z from "zod";
export declare const userLoginBody: z.ZodObject<{
  email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
  password: z.ZodString;
}, z.core.$strip>;
export type UserLoginBody = z.infer<typeof userLoginBody>;
export declare const userLoginSuccessData: z.ZodObject<{
  statusCode: z.ZodInt;
  statusName: z.ZodString;
  code: z.ZodString;
  message: z.ZodString;
  data: z.ZodObject<{
    token: z.ZodJWT;
  }, z.core.$strip>;
}, z.core.$strip>;
export type UserLoginSuccessData = z.infer<typeof userLoginSuccessData>;