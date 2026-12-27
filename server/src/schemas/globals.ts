import z from 'zod'

import { COUNTRY_CODES } from '../constants'

// #region genericServerResponse
export const genericServerResponse = z.object({
	statusCode: z.int(),
	statusName: z.string(),
	code: z.string(),
	message: z.string(),
})
export type GenericServerResponse = z.infer<typeof genericServerResponse>

// #region SerializedObjectId
export const OBJECT_ID_REGEX = /^[0-9a-f]{24}$/
export const serializedObjectId = z
	.string()
	.regex(OBJECT_ID_REGEX)
	.transform((val) => val.toLowerCase())
export type SerializedObjectId = z.infer<typeof serializedObjectId>

// #region TokenString
export const tokenString = z.jwt({ alg: 'HS256' })
export type TokenString = z.infer<typeof tokenString>

// #region booleanValueAsString
export const booleanValueAsString = z.enum(['true', 'false', '0', '1']).transform((value) => value === 'true' || value === '1')
export type BooleanValueAsString = z.infer<typeof booleanValueAsString>

// #region genericIdParam
export const genericIdParams = z.object({ id: serializedObjectId })
export type GenericIdParams = z.infer<typeof genericIdParams>

// #region GenericPaginationObject
export const genericPaginationObject = z.object({
	page: z.int(),
	limit: z.int(),
	skip: z.int(),
	totalResults: z.int(),
	totalPages: z.int(),
	pagesLeft: z.int(),
	hasNextPage: z.boolean(),
	hasPreviousPage: z.boolean(),
})
export type GenericPaginationObject = z.infer<typeof genericPaginationObject>

// #region generics
export const genericEmail = z.email().transform((val) => val.toLowerCase())
export const genericUsername = z.string().min(3).max(32)
export const genericPassword = z.string().min(8).max(48)

export const signedUserTokenObjectSchema = z.object({
	sub: serializedObjectId,
})
export type SignedUserTokenObject = z.infer<typeof signedUserTokenObjectSchema>

export const decodedUserTokenObjectSchema = z.object({
	sub: serializedObjectId,
	iat: z.int(),
	exp: z.int(),
})
export type DecodedUserTokenObject = z.infer<typeof decodedUserTokenObjectSchema>

export const countryCodeSchema = z.enum(COUNTRY_CODES)
export const countryCodeWithNullSchema = countryCodeSchema.nullable()

export type CountryCode = z.infer<typeof countryCodeSchema>
export type CountryCodeWithNull = z.infer<typeof countryCodeWithNullSchema>
