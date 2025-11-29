import { motion } from 'framer-motion'
import Link from 'next/link'
import { Dispatch, SetStateAction, useState } from 'react'

import { NextComponentType } from '@/types/next-component.type'

interface IProps {
	title: string
	href: string
	setHovered: Dispatch<SetStateAction<string | null>>
	isActive: boolean
}

const SidebarElement: NextComponentType<IProps> = ({
	title,
	href,
	setHovered,
	isActive
}) => {
	const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout | null>(null)

	const id = href.split('#').at(-1) as string

	return (
		<Link
			href={href}
			className='hover:text-black/50 transition-colors relative py-0.5 px-1.5'
			onMouseEnter={() => {
				setHovered(id)
				if (timeoutId) {
					clearTimeout(timeoutId)
				}
			}}
			onMouseLeave={() => {
				setTimeoutId(
					setTimeout(() => {
						setHovered(hovered => (hovered === id ? null : hovered))
					}, 250)
				)
			}}
		>
			{title}
			{isActive && (
				<motion.div
					layoutId='sidebar-element-border'
					className='absolute left-0 top-0 h-full w-full border-1 rounded-lg'
				/>
			)}
		</Link>
	)
}

export { SidebarElement }
