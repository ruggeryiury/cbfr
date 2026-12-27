import { create } from 'axios'

import type { GenericServerResponse, UserLoginBody, UserLoginSuccessData, UserRegisterBody } from '@schemas'

export const serverAxios = create({ baseURL: 'http://192.168.15.5:3000/api/v1', validateStatus: (status) => status < 500 })

export const serverAPI = {
	users: {
		login: (body: UserLoginBody) => serverAxios.post<UserLoginSuccessData>('users/login', body),
		register: (body: UserRegisterBody) => serverAxios.post<GenericServerResponse>('users/login', body),
	},
} as const
