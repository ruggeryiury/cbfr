import z from 'zod'

import { countryCodeSchema, genericEmail, genericPassword, genericUsername } from '../globals'

export const userRegisterBody = z.object({
	username: genericUsername,
	email: genericEmail,
	password: genericPassword,
	country: countryCodeSchema,
})
export type UserRegisterBody = z.infer<typeof userRegisterBody>
