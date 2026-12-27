import z from 'zod'

export const getPointByQRCodeQuerystring = z.object({
	content: z.coerce.string().pipe(z.base64url()),
	version: z.coerce.number().pipe(z.int()),
})
export type GetPointByQRCodeQuerystring = z.infer<typeof getPointByQRCodeQuerystring>
