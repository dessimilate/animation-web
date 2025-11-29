'use client'

import { motion } from 'framer-motion'

import { NextComponentType } from '@/types/next-component.type'

import { slowOut } from '@/config/timing-function'

interface IProps {
	isChecked: boolean
}

const ToggleParagraph: NextComponentType<IProps> = ({ isChecked }) => {
	const sentencesArray = [
		'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
		'Sed do eiusmod tempor incididunt ut',
		'labore et dolore magna aliqua.'
	]

	return (
		<p className='text-xl flex flex-col items-center mt-30'>
			{sentencesArray.map((text, i) => (
				<span
					key={`sentence-${i}`}
					className='overflow-hidden'
				>
					<motion.span
						className='block'
						initial={{ opacity: 0, y: '90%' }}
						animate={{
							opacity: isChecked ? 0 : 1,
							y: isChecked ? '90%' : '0%',
							transition: {
								duration: isChecked ? 0.4 : 0.7,
								delay: (isChecked ? 0.4 : 0.6) - i * 0.04,
								ease: slowOut
							}
						}}
					>
						{text}
					</motion.span>
				</span>
			))}
		</p>
	)
}

export { ToggleParagraph }
