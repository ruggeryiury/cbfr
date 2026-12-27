import z from "zod";
export declare const getDistanceFromPointQuerystring: z.ZodObject<{
  lat: z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodFloat64>;
  lon: z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodFloat64>;
}, z.core.$strip>;
export type GetDistanceFromPointQuerystring = z.infer<typeof getDistanceFromPointQuerystring>;