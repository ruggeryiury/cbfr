import z from 'zod'

export const getDistanceFromPointQuerystring = z.object({
	lat: z.coerce.number().pipe(z.float64()),
	lon: z.coerce.number().pipe(z.float64()),
})
export type GetDistanceFromPointQuerystring = z.infer<typeof getDistanceFromPointQuerystring>
