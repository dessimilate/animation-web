import type { Metadata } from 'next'
import { Work_Sans } from 'next/font/google'
import { type PropsWithChildren } from 'react'

import { SITE_NAME } from '@/config/seo.constant'

import { MainProvider } from '@/utils/providers/provider'

import './globals.css'

const font = Work_Sans({
	subsets: ['latin'],
	weight: ['300', '400', '500', '600']
})

export const metadata: Metadata = {
	title: {
		default: SITE_NAME,
		template: `%s | ${SITE_NAME}`
	},
	description: 'Best from PostWeb'
}

export default function RootLayout({ children }: Readonly<PropsWithChildren>) {
	return (
		<html lang='en'>
			<body className={font.className}>
				<MainProvider>{children}</MainProvider>
			</body>
		</html>
	)
}
