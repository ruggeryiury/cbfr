import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import { useUserQuery } from '../../core/api/useUserQuery'

export const Route = createFileRoute('/_authenticated/home')({
	component: RouteComponent,
	beforeLoad: () => {
		const token = localStorage.getItem('token')
		if (!token) throw redirect({ to: '/' })
	},
})

function RouteComponent() {
	const navigate = useNavigate()
	const { removeToken } = useUserQuery()
	return (
		<section>
			<button
				className="w-fit rounded-md bg-white/25 p-2 hover:bg-white/40"
				onClick={async (ev) => {
					ev.preventDefault()
					removeToken()
					navigate({ to: '/' })
				}}
			>
				LOGOUT
			</button>
		</section>
	)
}
