import fp from 'fastify-plugin'

import { calculateDistanceFromPoints } from '@lib/utils/gps'
import { type GenericIdParams, genericIdParams } from '@schemas'

import { ServerError, success } from '../../core/Response'
import { type GetDistanceFromPointQuerystring, getDistanceFromPointQuerystring } from '../../schemas/points/getDistanceFromPoint.schemas'

export const getDistanceFromPoint = fp(async (fastify) => {
	fastify.get<{ Params: GenericIdParams; Querystring: GetDistanceFromPointQuerystring }>(
		'/api/v1/points/:id/distance',
		{
			schema: {
				tags: ['Points/GPS'],
				summary: 'Gets the distance of you and a specific point',
				security: [
					{
						bearerAuth: [],
					},
				],
				params: genericIdParams,
				querystring: getDistanceFromPointQuerystring,
			},
		},
		async (req, reply) => {
			const { id } = req.params
			const doc = await fastify.dbFn.points.findById(id)
			if (!doc) throw new ServerError('not_found')

			const { lat, lon } = req.query
			const data = calculateDistanceFromPoints({ lat: doc.lat, lon: doc.lon }, { lat, lon }, doc.radius)

			return success(req, reply, {
				code: 'ok',
				data: {
					results: data,
				},
			})
		},
	)
})
