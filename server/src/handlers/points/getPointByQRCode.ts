import fp from 'fastify-plugin'

import { type GetPointByQRCodeQuerystring, getPointByQRCodeQuerystring } from '@schemas'

import { userBearerAuth } from '../../core/Auth'
import { QRCodeContent } from '../../core/QRCodeContent'
import { ServerError, success } from '../../core/Response'

export const getPointByQRCode = fp(async (fastify) => {
	fastify.get<{ Querystring: GetPointByQRCodeQuerystring }>(
		'/api/v1/points/read-qr',
		{
			schema: {
				tags: ['Points/GPS'],
				summary: 'Returns the information of a point',
				security: [
					{
						bearerAuth: [],
					},
				],
				querystring: getPointByQRCodeQuerystring,
			},
			preHandler: fastify.auth([userBearerAuth()]),
		},
		async (req, reply) => {
			const { content } = req.query
			const id = QRCodeContent.decryptEncQRCode(content)
			const doc = await fastify.dbFn.points.findById(id)
			if (!doc) throw new ServerError('not_found')
			console.log(doc)
			return success(req, reply, { code: 'ok', data: { point: doc } })
		},
	)
})
