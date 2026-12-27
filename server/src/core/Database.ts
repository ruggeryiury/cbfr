import bcrypt from 'bcryptjs'
import fp from 'fastify-plugin'
import { Collection, ObjectId } from 'mongodb'
import z from 'zod'

import { validatePassword } from '@lib/validators/validatePassword'
import { countryCodeSchema, genericEmail, genericPassword, genericUsername } from '@schemas'

import { POINT_CATEGORIES, POINT_EVENT_TYPES, POINT_ZONES } from '../constants'
import { ServerError } from './Response'

// #region Declarations
declare module 'fastify' {
	interface FastifyInstance {
		db: {
			users: Collection<UserModel>
			points: Collection<PointsModel>
			timeTrials: Collection<TimeTrialsModel>
			timeTrialRankings: Collection<TimeTrialRankingsModel>
			timeTrialEvents: Collection<TimeTrialEventsModel>
			achievements: Collection<AchievementsModel>
		}
		dbFn: {
			users: {
				/**
				 * Validates a provided password string. Automatically throws a `ServerError` when any of the password criterias don't match for the provided password string.
				 * - - - -
				 * @param {string} password The password to be validated.
				 * @returns {void}
				 * @throws {ServerError} When any of the password criterias don't match
				 */
				validateUserPassword: (password: string) => void
				/**
				 * Hashes the provided password with `bcrypt` password hashing algorithm and returns the hashed password.
				 * - - - -
				 * @param {string} password The password to be hashed.
				 * @returns {Promise<string>}
				 */
				hashPassword: (password: string) => Promise<string>
				/**
				 * Asynchronously finds an user by its e-mail and returns its database entry object. Returns `null` if the e-mail is not registered for any user.
				 * - - - -
				 * @param {string} email An e-mail address to fetch the user document from.
				 * @returns {Promise<UserModel | null>}
				 */
				findByEmail: (email: string) => Promise<UserModel | null>
				/**
				 * Asynchronously finds an user by its ID and returns its database entry object. Returns `null` if the provided ID doesn't match any user on the database registry.
				 * - - - -
				 * @param {string | ObjectId} id An ID to fetch the user document from.
				 * @returns {Promise<UserModel | null>}
				 */
				findById: (id: string | ObjectId) => Promise<UserModel | null>
				/**
				 * Asynchronously compares a user entry password (hashed) and a route-provided password (raw) to validate an user login. Automatically throws a `ServerError` (code `USER_LOGIN_WRONG_CREDENTIALS`) when the route-provided password and the user entry password hash don't match.
				 * - - - -
				 * @param {string} password The raw password provided by the login request body.
				 * @param {string} passwordHash The hashed password from a user database entry.
				 * @returns {Promise<void>}
				 * @throws {ServerError} When the route-provided password and the user entry password hash don't match.
				 */
				comparePasswordForLogin: (password: string, passwordHash: string) => Promise<void>
				/**
				 * Signs a token that will identify and authenticate the user of subsequent requests.
				 * - - - -
				 * @param {FastifyRequest} req The request instance of the login handler.
				 * @param {UserModel} user The user document you want to sign the token for.
				 */
				signToken(req: FastifyRequest, user: UserModel): string
			}
			points: {
				/**
				 * Asynchronously finds a point by its ID and returns its database entry object. Returns `null` if the provided ID doesn't match any user on the database registry.
				 * - - - -
				 * @param {string | ObjectId} id An ID to fetch the point document from.
				 * @returns {Promise<PointsModel | null>}
				 */
				findById: (id: string | ObjectId) => Promise<PointsModel | null>
			}
			timeTrials: {
				/**
				 * Asynchronously finds a time trial challenge by its ID and returns its database entry object. Returns `null` if the provided ID doesn't match any user on the database registry.
				 * - - - -
				 * @param {string | ObjectId} id An ID to fetch the time trial document from.
				 * @returns {Promise<TimeTrialsModel | null>}
				 */
				findById: (id: string | ObjectId) => Promise<TimeTrialsModel | null>
			}
			timeTrialRankings: {
				/**
				 * Asynchronously finds a time trial ranking by its ID and returns its database entry object. Returns `null` if the provided ID doesn't match any user on the database registry.
				 * - - - -
				 * @param {string | ObjectId} id An ID to fetch the time trial ranking document from.
				 * @returns {Promise<TimeTrialRankingsModel | null>}
				 */
				findById: (id: string | ObjectId) => Promise<TimeTrialRankingsModel | null>
			}
			timeTrialEvents: {
				/**
				 * Asynchronously finds a time trial events by its ID and returns its database entry object. Returns `null` if the provided ID doesn't match any user on the database registry.
				 * - - - -
				 * @param {string | ObjectId} id An ID to fetch the time trial event document from.
				 * @returns {Promise<TimeTrialEventsModel | null>}
				 */
				findById: (id: string | ObjectId) => Promise<TimeTrialEventsModel | null>
			}
		}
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
	country: countryCodeSchema,
	createdAt: z.date(),
	updatedAt: z.date(),
})
export type UserModel = z.infer<typeof userModel>

export const pointsModel = z.object({
	_id: z.instanceof(ObjectId),
	lat: z.float64(),
	lon: z.float64(),
	radius: z.int().optional(),
	code: z.string(),
	category: z.enum(POINT_CATEGORIES),
	zone: z.enum(POINT_ZONES),
	public: z.boolean(),
	events: z.array(z.object({ type: z.enum(POINT_EVENT_TYPES), id: z.instanceof(ObjectId) })),
})
export type PointsModel = z.infer<typeof pointsModel>

export const timeTrialsModel = z.object({
	_id: z.instanceof(ObjectId),
	code: z.string(),
	points: z.array(z.instanceof(ObjectId)),
})
export type TimeTrialsModel = z.infer<typeof timeTrialsModel>

export const timeTrialRankingsModel = z.object({
	_id: z.instanceof(ObjectId),
	timeTrialId: z.instanceof(ObjectId),
	userId: z.instanceof(ObjectId),
	time: z.int(),
})
export type TimeTrialRankingsModel = z.infer<typeof timeTrialRankingsModel>

export const timeTrialEventsModel = z.object({
	_id: z.instanceof(ObjectId),
	timeTrialId: z.instanceof(ObjectId),
	userId: z.instanceof(ObjectId),
	parentEventId: z.instanceof(ObjectId).optional(),
	timestamp: z.int(),
})
export type TimeTrialEventsModel = z.infer<typeof timeTrialEventsModel>

export const achievementsModel = z.object({
	_id: z.instanceof(ObjectId),
	userId: z.instanceof(ObjectId),
	codeId: z.instanceof(ObjectId),
	obtainedAt: z.date(),
})
export type AchievementsModel = z.infer<typeof achievementsModel>

// #region Plugin
/**
 * ## Database Plugin
 * - - - -
 * Sets the database collections, adding indexes and decorators on the server's instance object.
 */
export const DatabasePlugin = fp(async (fastify) => {
	if (!fastify.mongo.db) throw new Error('Database decorator not implemented. Please start the MongoDB Plugin for Fastify first.')

	const users = fastify.mongo.db.collection<UserModel>('users')
	const points = fastify.mongo.db.collection<PointsModel>('points')
	const timeTrials = fastify.mongo.db.collection<TimeTrialsModel>('time_trials')
	const timeTrialRankings = fastify.mongo.db.collection<TimeTrialRankingsModel>('time_trial_rankings')
	const timeTrialEvents = fastify.mongo.db.collection<TimeTrialEventsModel>('time_trial_events')
	const achievements = fastify.mongo.db.collection<AchievementsModel>('achievements')
	if (!users || !points || !timeTrials || !timeTrialRankings || !timeTrialEvents || !achievements) throw new Error("Couldn't estabilish schema documents for the database")

	await users.createIndex('email', { unique: true }, {})
	await users.createIndex('username', { unique: true }, {})

	await points.createIndex('code', { unique: true }, {})

	fastify.decorateRequest('userDocument')

	fastify.decorate('db', { users, points, timeTrials, timeTrialRankings, timeTrialEvents, achievements })
	fastify.decorate('dbFn', {
		users: {
			validateUserPassword: (password) => {
				const { error: userPasswordError } = validatePassword(password, { minLength: 8, maxLength: 48 })

				if (userPasswordError) {
					switch (userPasswordError) {
						case 'tooSmall':
							throw new ServerError('err_password_too_small')
						case 'tooBig':
							throw new ServerError('err_password_too_big')
						case 'noUppercase':
							throw new ServerError('err_password_no_uppercase')
						case 'noLowercase':
							throw new ServerError('err_password_no_lowercase')
						case 'noNumbers':
							throw new ServerError('err_password_no_numbers')
						case 'noSpecialChars':
							throw new ServerError('err_password_no_special_chars')
					}
				}
			},
			hashPassword: async (password) => {
				const salt = await bcrypt.genSalt(12)
				const hashedPassword = await bcrypt.hash(password, salt)
				return hashedPassword
			},
			findByEmail: async (email) => await fastify.db.users.findOne({ email }),
			findById: async (id) => await fastify.db.users.findOne({ _id: new fastify.mongo.ObjectId(id) }),
			comparePasswordForLogin: async (password, passwordHash) => {
				const isCorrectPassword = await bcrypt.compare(password, passwordHash)
				if (!isCorrectPassword) throw new ServerError('err_login_wrong_credentials')
			},
			signToken: (req, user) => {
				return req.server.jwt.sign({ sub: user._id.toString() }, req.server.env.DISABLE_TOKEN_EXPIRATION && req.server.env.NODE_ENV === 'development' ? {} : { expiresIn: '30 days' })
			},
		},
		points: {
			findById: async (id) => await fastify.db.points.findOne({ _id: new fastify.mongo.ObjectId(id) }),
		},
		timeTrials: {
			findById: async (id) => await fastify.db.timeTrials.findOne({ _id: new fastify.mongo.ObjectId(id) }),
		},
		timeTrialRankings: {
			findById: async (id) => await fastify.db.timeTrialRankings.findOne({ _id: new fastify.mongo.ObjectId(id) }),
		},
		timeTrialEvents: {
			findById: async (id) => await fastify.db.timeTrialEvents.findOne({ _id: new fastify.mongo.ObjectId(id) }),
		},
	})
})
