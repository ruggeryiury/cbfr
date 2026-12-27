import z from 'zod'

export const qrCodeRegisterBody = z.object({
	lat: z.float64(),
	lon: z.float64(),
	content: z.string(),
	version: z.int(),
})
export type QRCodeRegisterBody = z.infer<typeof qrCodeRegisterBody>
