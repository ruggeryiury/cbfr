import Fastify, { LogController } from 'fastify'

import type { ZodTypeProvider } from '@fastify/type-provider-zod'

import { ServerInit } from './core/ServerInit'
import { ServerLog } from './core/ServerLog'

try {
	const app = Fastify({ logController: new LogController({ disableRequestLogging: true }) }).withTypeProvider<ZodTypeProvider>()

	await ServerInit.init(app)
	const isDev = app.isDev()
	ServerLog.writeCascade(['CBFR Server v1.0.0\n', isDev ? `${ServerLog.chalk.bgYellow(ServerLog.chalk.black(' DEVELOPMENT MODE '))}\n` : '', '\n'])

	ServerLog.logCascade(['Server listening at:', ServerLog.chalk.bgBlue(ServerLog.chalk.black(` ${ServerLog.getNetInterfacePort(app)} `)), ''])
	await app.ready()
	await app.listen({ port: app.env.PORT, host: app.env.HOST ?? (app.isDev() ? '0.0.0.0' : 'localhost') })
} catch (err) {
	console.error(err)
	process.exit(1)
}
