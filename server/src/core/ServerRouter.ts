import type { FastifyInstance } from 'fastify'

import { getDistanceFromPoint } from '../handlers/points/getDistanceFromPoint'
import { getPointByQRCode } from '../handlers/points/getPointByQRCode'
import { qrCodeRegister } from '../handlers/qrcode/qrCodeRegister'
import { userLogin } from '../handlers/users/userLogin'
import { userRegister } from '../handlers/users/userRegister'

/**
 * A class with static methods related to server routing.
 */
export class ServerRouter {
	/**
	 * Initializes all the server routes.
	 * - - - -
	 * @param {FastifyInstance} app The Fastify instance of the server.
	 */
	static async init(app: FastifyInstance) {
		// Users
		await app.register(userLogin)
		await app.register(userRegister)

		await app.register(getPointByQRCode)
		await app.register(qrCodeRegister)
		await app.register(getDistanceFromPoint)
	}
}
