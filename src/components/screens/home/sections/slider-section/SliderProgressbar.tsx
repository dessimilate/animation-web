'use client'

import { motion } from 'framer-motion'

import { NextComponentType } from '@/types/next-component.type'

import { slowOut } from '@/config/timing-function'

interface IProps {
	percent: number
}

const SliderProgressbar: NextComponentType<IProps> = ({ percent }) => {
	return (
		<div className='h-4 w-40 border-main-text border m-auto rounded-full mb-4 overflow-hidden relative'>
			<motion.div
				className='bg-main-text absolute left-0 h-full rounded-full'
				animate={{
					width: `${percent}%`
				}}
				transition={{ ease: slowOut, duration: 0.5 }}
			/>
		</div>
	)
}

export { SliderProgressbar }
