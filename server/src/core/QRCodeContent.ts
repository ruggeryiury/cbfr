import { ObjectId } from 'mongodb'
import { BinaryWriter, Cryptography } from 'node-lib'

export class QRCodeContent {
	static readonly key: Uint8Array = new Uint8Array([160, 181, 143, 149, 128, 144, 48, 169, 230, 84, 21, 18, 82, 100, 50, 175, 192, 61, 255, 136, 248, 130, 81, 240, 23, 76, 94, 2, 212, 69, 236, 166])
	static readonly iv: Uint8Array = new Uint8Array([170, 139, 136, 42, 201, 93, 56, 135, 168, 55, 246, 177, 74, 238, 111, 233])

	static decryptEncQRCode(content: string): ObjectId {
		const writer = new BinaryWriter()
		const contentBytes = Buffer.from(content, 'base64url')
		const decrypt = Cryptography.stream.createDecipheriv('aes-256-cbc', this.key, this.iv)
		writer.write(decrypt.update(contentBytes))
		writer.write(decrypt.final())
		return new ObjectId(writer.toBuffer().toString('hex'))
	}

	static encryptData(data: Buffer | string | BinaryWriter): Buffer {
		const writer = new BinaryWriter()
		const encrypt = Cryptography.stream.createCipheriv('aes-256-cbc', this.key, this.iv)
		if (data instanceof BinaryWriter) writer.write(encrypt.update(data.toBuffer()))
		else writer.write(encrypt.update(data))

		writer.write(encrypt.final())
		return writer.toBuffer()
	}
}
