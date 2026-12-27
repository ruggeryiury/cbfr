import Fastify, { LogController } from 'fastify'
import { BinaryWriter } from 'node-lib'
import QRCode from 'qrcode'

import type { ZodTypeProvider } from '@fastify/type-provider-zod'

import { QRCodeContent } from './core/QRCodeContent'
import { ServerInit } from './core/ServerInit'
import { ServerLog } from './core/ServerLog'
import { ServerRouter } from './core/ServerRouter'

const w = new BinaryWriter()
w.writeUTF8('Para mais detalhes deste QR Code, acesse cbfr.com.br e leia o QR Code pelo site!\n1\n')
const encData = QRCodeContent.encryptData(Buffer.from('6b2eb1e190540ded408eb9c8', 'hex'))
w.write(encData.toString('base64url'))
console.log(encData.toString('base64url'))
console.log(await QRCode.toString(w.toBuffer().toString('utf-8'), { type: 'utf8', width:25, errorCorrectionLevel: 'Q' }))

// ---------------------------------------------------------------------------------------------------------------------------------
try {
	const app = Fastify({ logController: new LogController({ disableRequestLogging: true }) }).withTypeProvider<ZodTypeProvider>()

	await ServerInit.init(app)
	await ServerRouter.init(app)

	const isDev = app.isDev()
	ServerLog.writeCascade(['CBFR Server v1.0.0\n', isDev ? `${ServerLog.chalk.bgYellow(ServerLog.chalk.black(' DEVELOPMENT MODE '))}\n` : '', '\n'])

	ServerLog.logCascade(['Server listening at:', ServerLog.chalk.bgBlue(ServerLog.chalk.black(` ${ServerLog.getNetInterfacePort(app)} `)), ''])
	if (isDev) ServerLog.logCascade(['Check the Server API Documentation:', ServerLog.chalk.bgGreen(ServerLog.chalk.black(` ${ServerLog.getNetInterfacePort(app)}/docs `)), ''])
	await app.ready()
	await app.listen({ port: app.env.PORT, host: app.env.HOST ?? (app.isDev() ? '0.0.0.0' : 'localhost') })
} catch (err) {
	console.error(err)
	process.exit(1)
}
