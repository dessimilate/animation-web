'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { type PropsWithChildren, useState } from 'react'

import { Layout } from '@/components/layouts/layout/Layout'
import { GlobalLoader } from '@/components/ui/GlobalLoader'

const MainProvider = ({ children }: PropsWithChildren) => {
	const [client] = useState(
		new QueryClient({
			defaultOptions: {
				queries: {
					refetchOnWindowFocus: false,
					gcTime: 1000 * 60 * 60 * 24,
					staleTime: 1000 * 60 * 5
				}
			}
		})
	)

	return (
		<QueryClientProvider client={client}>
			<Layout>{children}</Layout>
			<GlobalLoader />
		</QueryClientProvider>
	)
}

export { MainProvider }
