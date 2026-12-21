import { createRoot } from 'react-dom/client'
import { queryClient, router } from './core/clients'
import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from '@tanstack/react-router'

// import './assets/styles/index.css'
// import { i18nextInit } from './core/locale/i18nextInit'

// i18nextInit()

createRoot(document.getElementById('root')!).render(
	<QueryClientProvider client={queryClient}>
		<RouterProvider router={router} />
	</QueryClientProvider>,
)
