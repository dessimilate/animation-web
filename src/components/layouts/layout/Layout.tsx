import { PropsWithChildren } from 'react'

import { NextComponentType } from '@/types/next-component.type'

import { Sidebar } from './sidebar/Sidebar'

const Layout: NextComponentType<PropsWithChildren> = ({ children }) => {
	return (
		<>
			<Sidebar />

			<main>{children}</main>

			<svg className='hidden'>
				<filter id='liquid'>
					<feTurbulence
						type='turbulence'
						baseFrequency='0.01'
						numOctaves='2'
						result='turbulence'
					/>
					<feDisplacementMap
						in='SourceGraphic'
						in2='turbulence'
						scale='40'
						xChannelSelector='R'
						yChannelSelector='G'
					/>
				</filter>
			</svg>
		</>
	)
}

export { Layout }
