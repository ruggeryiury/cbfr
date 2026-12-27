import fp from 'fastify-plugin'

import { calculateDistanceFromPoints } from '@lib/utils/gps'

import { userBearerAuth } from '../../core/Auth'
import { QRCodeContent } from '../../core/QRCodeContent'
import { ServerError, success } from '../../core/Response'
import { type QRCodeRegisterBody, qrCodeRegisterBody } from '../../schemas/points/qrCodeRegister.schemas'

export const qrCodeRegister = fp(async (fastify) => {
	fastify.post<{ Body: QRCodeRegisterBody }>(
		'/api/v1/qrpoint/register',
		{
			schema: {
				tags: ['QR Codes'],
				summary: 'Authenticates a read QR Code from the user',
				security: [
					{
						bearerAuth: [],
					},
				],
				body: qrCodeRegisterBody,
			},
			preHandler: fastify.auth([userBearerAuth()]),
		},
		async (req, reply) => {
			const { content, lat, lon } = req.body
			const id = QRCodeContent.decryptEncQRCode(content)
			const doc = await fastify.dbFn.points.findById(id)
			if (!doc) throw new ServerError('not_found')

			const results = calculateDistanceFromPoints({ lat: doc.lat, lon: doc.lon }, { lat, lon }, doc.radius)

			console.log(doc, results)

			if (!results.isWithinRadius) throw new ServerError('unauthorized')

			// const now = new Date()
			// await fastify.db.achievements.insertOne({ _id: new fastify.mongo.ObjectId(), userId: new fastify.mongo.ObjectId(req.user.sub), codeId: new fastify.mongo.ObjectId(id), obtainedAt: now })
			return success(req, reply, 'ok')
		},
	)
})
