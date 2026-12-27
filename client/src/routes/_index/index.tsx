import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import { CBFRLogoWhite, CBFRPlaceholderWide2 } from '../../core/images'
import { useEffect, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useUserQuery } from '../../core/api/useUserQuery'
import { useForm } from 'react-hook-form'
import { userLoginBody } from 'cbfr-server/schemas'
import { useIndexState } from './-index.schema'
import { useShallow } from 'zustand/shallow'
import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'

export const Route = createFileRoute('/_index/')({
	component: RouteComponent,
	beforeLoad: async () => {
		const token = localStorage.getItem('token')
		if (token) throw redirect({ to: '/home' })
	},
})

function RouteComponent() {
	const { t, i18n } = useTranslation()
	const navigate = useNavigate()
	const { login, token, setNewToken } = useUserQuery()
	const { lastEmailError, lastPasswordError, lastRequestError, resetIndexState, setIndexState, showPassword } = useIndexState(useShallow((x) => x))

	useEffect(() => {
		return () => {
			resetIndexState()
		}
	}, [])

	const {
		register,
		handleSubmit,
		setError,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(
			userLoginBody.extend({
				password: userLoginBody.shape.password.refine((val) => /[A-Z]/.test(val) && /[a-z]/.test(val) && /[0-9]/.test(val) && /[!@#$%^&*(),.?":{}|<>_-]/.test(val)),
			}),
		),
		defaultValues: { email: 'ruggeryiury@gmail.com', password: '@AAAaaa123' },
	})

	useEffect(() => {
		if (login.data) {
			if (login.data.statusCode !== 200) {
				if (login.data.code === 'err_user_not_found') {
					setIndexState({ lastEmailError: login.data.code.toLowerCase() })
					setError('email', new Error(), { shouldFocus: true })
				} else if (login.data.code === 'err_login_wrong_credentials') {
					setIndexState({ lastPasswordError: login.data.code.toLowerCase() })
					setError('password', new Error(), { shouldFocus: true })
				} else if (login.data.code === 'err_banned_user') {
					setIndexState({ lastRequestError: login.data.code.toLowerCase() })
				}
				return
			}
			if (login.data?.data) setNewToken(login.data.data.token)
			navigate({ to: '/home' })
		}
	}, [login.data, setError, setIndexState, navigate])
	return (
		<section className="h-screen w-full items-center justify-center bg-cover bg-left px-6 py-8" style={{ backgroundImage: `url(${CBFRPlaceholderWide2})` }}>
			<div className="mb-3 rounded-md border-3 border-[#064e3f] p-1">
				<div className="bg-[#faeece] p-3">
					<h1 className="text-center text-5xl font-bold">{t('title')}</h1>
					<p className="text-center">{t('login_page_desc')}</p>
				</div>
			</div>
			<form className="w-full rounded-md border-3 border-[#064e3f] p-1" onSubmit={handleSubmit(async (data) => login.mutate(data))}>
				<div className="bg-[#faeece] p-3">
					<h1 className="mb-3 text-2xl font-extrabold uppercase">{t('login')}</h1>
					<label htmlFor="email" className="mb-1">
						{t('email')}
					</label>
					<input type="email" {...register('email')} className="mb-2 rounded-md p-1" />
					<label htmlFor="email" className="mb-1">
						{t('password')}
					</label>
					<input type={showPassword ? 'text' : 'password'} {...register('password')} className="mb-3 rounded-md p-1" />
					<button type="submit" className="w-fit rounded-md border bg-[#02834b] p-2 text-[#eee] uppercase hover:bg-[#02b467] active:bg-[#00c972]">
						{t('enter')}
					</button>
					<motion.div initial={{ opacity: 0, height: '0', scaleY: 0 }} animate={lastRequestError ? { opacity: 1, height: 'auto', scaleY: 1 } : { opacity: 0, height: '0', scaleY: 0 }} className="origin-top">
						<p className="text-xs text-red-600">{t(lastRequestError)}</p>
						<div className="mb-2" />
					</motion.div>
				</div>
			</form>
			<div className="mt-6 flex-row">
				<button
					className="mr-3 last:mr-0"
					onClick={(ev) => {
						ev.preventDefault()
						i18n.changeLanguage('en-US')
					}}
				>
					<img src="https://flagicons.lipis.dev/flags/4x3/us.svg" width={32} />
				</button>
				<button
					className="mr-3 last:mr-0"
					onClick={(ev) => {
						ev.preventDefault()
						i18n.changeLanguage('pt-BR')
					}}
				>
					<img src="https://flagicons.lipis.dev/flags/4x3/br.svg" width={32} />
				</button>
				{/* <button className="mr-3 last:mr-0">
					<img src="https://flagicons.lipis.dev/flags/4x3/es.svg" width={32} />
				</button> */}
			</div>
		</section>
	)
}
