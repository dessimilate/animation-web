'use client'

import { motion } from 'framer-motion'
import useMeasure from 'react-use-measure'

import { NextComponentType } from '@/types/next-component.type'

import { slowOut } from '@/config/timing-function'

import { cn } from '@/utils/cn'

interface IProps {
	isChecked: boolean
	setIsChecked: (isChecked: boolean) => void
}

const ToggleCheckbox: NextComponentType<IProps> = ({
	isChecked,
	setIsChecked
}) => {
	const [ref, { height, width }] = useMeasure()

	return (
		<motion.div
			className='absolute top-85 z-20'
			initial={{ width: 900, height: 480, rotate: 250, opacity: 0 }}
			animate={{
				width: 300,
				height: 160,
				rotate: 0,
				opacity: 1,
				transition: {
					duration: 1,
					ease: slowOut
				}
			}}
		>
			<motion.label
				htmlFor='toggle-section-checkbox'
				className='relative h-full w-full block'
			>
				<input
					id='toggle-section-checkbox'
					type='checkbox'
					className='appearance-none w-full h-full border cursor-pointer border-none bg-main-section rounded-full shadow-center-md'
					checked={isChecked}
					onChange={e => setIsChecked(e.target.checked)}
				/>
				<div
					className='w-[calc(100%-1rem)] h-[calc(100%-1rem)] absolute rounded-full right-1/2 translate-x-1/2 bottom-1/2 translate-y-1/2 inset-shadow-black/20 inset-shadow-sm'
					ref={ref}
				>
					<div className='relative w-full h-full'>
						<div
							className={cn(
								'flex justify-center items-center absolute bg-blue-500 bottom-1/2 translate-y-1/2 rounded-full transition-[left,background-color] before:h-8/10 before:w-8/10 before:rounded-full before:inset-shadow-black/20 before:inset-shadow-sm duration-500 aspect-square h-9/10',
								{ 'bg-green-500': isChecked }
							)}
							style={{
								left: `${(isChecked ? width - height : 0) + height * 0.05}px`
							}}
						/>
					</div>
				</div>
			</motion.label>
		</motion.div>
	)
}

export { ToggleCheckbox }
