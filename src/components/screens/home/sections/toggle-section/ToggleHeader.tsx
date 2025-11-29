'use client'

import { motion } from 'framer-motion'
import { Anton } from 'next/font/google'

import { NextComponentType } from '@/types/next-component.type'

import { cn } from '@/utils/cn'
import { slowOut } from '@/config/timing-function'

const font = Anton({
	subsets: ['latin'],
	weight: ['400']
})

interface IProps {
	isChecked: boolean
}

const ToggleHeader: NextComponentType<IProps> = ({ isChecked }) => {
	const titlesArray = ['Lorem Ipsum', 'Dolor Sit Amet']

	return (
		<h1
			className={cn(
				'flex flex-col text-[160px] items-center leading-none',
				font.className
			)}
		>
			{titlesArray.map((text, i) => (
				<span
					className='flex overflow-hidden'
					key={`text-${i}`}
				>
					{text.split(' ').map((char, j) => (
						<motion.div
							key={`letter-${i}-${j}`}
							initial={{ opacity: 0, y: '90%' }}
							animate={{
								opacity: isChecked ? 0 : 1,
								y: isChecked ? '90%' : '0%',
								transition: {
									duration: isChecked ? 0.4 : 0.7,
									delay: (isChecked ? 0.2 : 0.4) - j * 0.04,
									ease: slowOut
								}
							}}
						>
							{j !== 0 ? '\u00A0' + char : char}
						</motion.div>
					))}
				</span>
			))}
		</h1>
	)
}

export { ToggleHeader }
