import z from "zod";
export declare const getPointByQRCodeQuerystring: z.ZodObject<{
  content: z.ZodPipe<z.ZodCoercedString<unknown>, z.ZodBase64URL>;
  version: z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodInt>;
}, z.core.$strip>;
export type GetPointByQRCodeQuerystring = z.infer<typeof getPointByQRCodeQuerystring>;