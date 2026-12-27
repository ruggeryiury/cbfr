import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { serverAPI } from 'cbfr-server/api'
import type { GenericServerResponse, UserLoginBody, UserLoginSuccessData, UserRegisterBody } from 'cbfr-server/schemas'
import type { AxiosError } from 'axios'

export function useUserQuery() {
	const queryClient = useQueryClient()

	const [token, setToken] = useState<string | null>(localStorage.getItem('token'))
	const removeToken = () => {
		setToken(null)
		localStorage.removeItem('token')
	}
	const setNewToken = (token: string) => {
		setToken(token)
		localStorage.setItem('token', token)
	}

	const login = useMutation<UserLoginSuccessData, AxiosError, UserLoginBody>({
		mutationFn: async (body) => {
			const res = await serverAPI.users.login(body)
			return res.data
		},
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: ['me'] })
		},
	})

	const register = useMutation<GenericServerResponse, AxiosError, UserRegisterBody>({
		mutationFn: async (body) => {
			const res = await serverAPI.users.register(body)
			return res.data
		},
	})

	return { queryClient, token, removeToken, setNewToken, login, register }
}
