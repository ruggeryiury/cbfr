import z from 'zod'

import { POINT_CATEGORIES, POINT_EVENT_TYPES, POINT_ZONES } from '../constants'
import { countryCodeSchema, genericEmail, genericPassword, genericUsername, serializedObjectId } from './globals'

export const userDocument = z.object({
	_id: serializedObjectId,
	username: genericUsername,
	email: genericEmail,
	password: genericPassword,
	emailVerified: z.boolean(),
	active: z.boolean(),
	admin: z.boolean(),
	/**
	 * ISO 3166-1 alpha-2.
	 */
	country: countryCodeSchema,
	createdAt: z.iso.datetime(),
	updatedAt: z.iso.datetime(),
})
export type UserDocument = z.infer<typeof userDocument>

export const pointsDocument = z.object({
	_id: serializedObjectId,
	lat: z.float64(),
	lon: z.float64(),
	radius: z.int(),
	code: z.string(),
	category: z.enum(POINT_CATEGORIES),
	zone: z.enum(POINT_ZONES),
	public: z.boolean(),
	events: z.array(z.object({ type: z.enum(POINT_EVENT_TYPES), id: serializedObjectId })),
})
export type PointsDocument = z.infer<typeof pointsDocument>

export const timeTrialsDocument = z.object({
	_id: serializedObjectId,
	code: z.string(),
	points: z.array(serializedObjectId),
})
export type TimeTrialsDocument = z.infer<typeof timeTrialsDocument>

export const achievementsDocument = z.object({
	_id: serializedObjectId,
	userId: serializedObjectId,
	codeId: serializedObjectId,
	obtainedAt: z.date(),
})
export type AchievementsDocument = z.infer<typeof achievementsDocument>
