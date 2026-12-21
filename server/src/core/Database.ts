import fp from 'fastify-plugin'
import { Collection, ObjectId } from 'mongodb'
import z from 'zod'

import { genericEmail, genericPassword, genericUsername } from '@schemas'

// #region Declarations
declare module 'fastify' {
	interface FastifyInstance {
		db: {
			users: Collection<UserModel>
		}
		// dbFuncs: {}
	}
}

// #region Models
export const userModel = z.object({
	_id: z.instanceof(ObjectId),
	username: genericUsername,
	email: genericEmail,
	password: genericPassword,
	emailVerified: z.boolean(),
	active: z.boolean(),
	admin: z.boolean(),
	/**
	 * ISO 3166-1 alpha-2.
	 */
	country: z.union([z.string().regex(/^[A-Z]{2}$/)]),
	createdAt: z.date(),
	updatedAt: z.date(),
})
export type UserModel = z.infer<typeof userModel>

// #region Plugin
/**
 * ## Database Plugin
 * - - - -
 * Sets the database collections, adding indexes and decorators on the server's instance object.
 */
export const DatabasePlugin = fp(async (fastify) => {
	if (!fastify.mongo.db) throw new Error('Database decorator not implemented. Please start the MongoDB Plugin for Fastify first.')

	const users = fastify.mongo.db.collection<UserModel>('users')
	if (!users) throw new Error("Couldn't estabilish schema documents for the database")

	await users.createIndex('email', { unique: true }, {})
	await users.createIndex('username', { unique: true }, {})

	fastify.decorateRequest('userDocument')

	fastify.decorate('db', { users })
})
