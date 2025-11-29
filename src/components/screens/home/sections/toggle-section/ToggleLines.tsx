'use client'

import { motion } from 'framer-motion'
import { Anton } from 'next/font/google'
import { useEffect, useState } from 'react'
import useMeasure from 'react-use-measure'

import { NextComponentType } from '@/types/next-component.type'

import { slowOut } from '@/config/timing-function'

import { cn } from '@/utils/cn'
import { getRandomInt } from '@/utils/random-number'

const font = Anton({
	subsets: ['latin'],
	weight: ['400']
})

interface IProps {
	isChecked: boolean
}

const ToggleLines: NextComponentType<IProps> = ({ isChecked }) => {
	const lineText = 'Lorem Ipsum Dolor Sit Amet'
	const linesCount = 5

	const linesRadPreset = [
		[-0.21, 0.164, -0.05, 0.208, 0.1],
		[0.123, 0.201, 0.059, 0.127, 0.3],
		[0.03, -0.082, -0.056, 0.079, -0.064],
		[0.166, -0.24, 0.289, -0.099, 0.198],
		[-0.286, 0.263, -0.277, -0.1, -0.087],
		[-0.077, -0.161, -0.046, -0.245, 0.185],
		[-0.186, 0.237, 0.128, 0.244, 0.276],
		[-0.053, -0.283, 0.207, -0.254, 0.121],
		[-0.127, 0.288, -0.102, -0.024, 0.245],
		[0.186, -0.114, 0.082, -0.225, -0.206]
	]

	const [linesRad, setLinesRad] = useState<number[]>(linesRadPreset[0])
	const [offsetY, setOffsetY] = useState(0)

	useEffect(() => {
		if (isChecked) {
			const randomIndex = getRandomInt(0, linesRadPreset.length - 1)

			setLinesRad(linesRadPreset[randomIndex])
		}

		const handleScroll = () => setOffsetY(window.scrollY)

		if (window) {
			window.addEventListener('scroll', handleScroll)
		}

		return () => window.removeEventListener('scroll', handleScroll)
	}, [isChecked])

	return (
		<div
			className='absolute w-full h-full top-0 left-0'
			style={{ translate: '0px ' + offsetY * 0.3 + 'px' }}
		>
			<div className={cn('relative w-full h-full', font.className)}>
				{new Array(linesCount).fill(lineText).map((text, i) => (
					<motion.div
						key={i}
						className='absolute bg-main-text text-main-section text-[190px] text-nowrap px-120 shadow-center-md'
						initial={{
							[i % 2 ? 'left' : 'right']: '150%'
						}}
						animate={{
							translateX: isChecked
								? (i % 2 ? -3000 : 3000) * Math.cos(linesRad[i])
								: 0,
							translateY: isChecked
								? (i % 2 ? -3000 : 3000) * Math.sin(linesRad[i])
								: 0
						}}
						transition={{ duration: 1, ease: slowOut }}
						style={{
							rotate: `${linesRad[i]}rad`,
							top: (i % 2 ? 3000 : -3000) * Math.sin(linesRad[i]) + i * 180
						}}
					>
						{text}
					</motion.div>
				))}
			</div>
		</div>
	)
}

export { ToggleLines }
