'use client'

import { motion } from 'framer-motion'
import { shuffle } from 'lodash'
import { Anton } from 'next/font/google'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import { NextComponentType } from '@/types/next-component.type'

import { slowOut } from '@/config/timing-function'
import { URLS } from '@/config/urls.config'

import { cn } from '@/utils/cn'
import { useSectionStore } from '@/utils/store/sectionStore'

const font = Anton({
	subsets: ['latin'],
	weight: ['400']
})

const ScrollTriggerSection: NextComponentType = () => {
	const text = 'LOREM IPSUM'
	const [charOrder] = useState(
		shuffle([...new Array(text.length)].map((_, i) => i))
	)

	const sectionHeight = 4

	const { setRef, refs } = useSectionStore()

	const [scrolled, setScrolled] = useState(0)

	useEffect(() => {
		const block = refs[URLS.HOME_ANCHORS.SCROLL_TRIGGER]
		if (!block) return

		const updateDistance = () => {
			const { top } = block.getBoundingClientRect()

			const viewportHeight = window.innerHeight
			const maxDistance = viewportHeight * (sectionHeight - 1)
			const distance = Math.min(-top - viewportHeight, maxDistance)

			setScrolled(distance / maxDistance)
		}

		window.addEventListener('scroll', updateDistance)
		updateDistance()

		return () => window.removeEventListener('scroll', updateDistance)
	}, [refs])

	const scrollPercent = Math.min(1, scrolled + 0.4)

	return (
		<section
			id={URLS.HOME_ANCHORS.SCROLL_TRIGGER}
			className={cn('w-full relative', font.className)}
			style={{ height: sectionHeight * 100 + 'vh' }}
			ref={el => setRef(URLS.HOME_ANCHORS.SCROLL_TRIGGER, el)}
		>
			<div className='h-screen w-full sticky top-0'>
				<div className='h-full w-full flex justify-center items-center relative'>
					<div className='flex overflow-hidden'>
						{text.split('').map((char, i) => {
							let y =
								(scrollPercent - charOrder[i] / text.length) / (1 / text.length)
							y = (1 - Math.max(0, Math.min(1, y))) * 100

							return (
								<motion.div
									key={`scroll-trigger-${i}`}
									className='text-[200px] text-main-text'
									initial={{ y: '100%' }}
									animate={{ y: y + '%' }}
								>
									{char === ' ' ? '\u00A0' : char}
								</motion.div>
							)
						})}
					</div>

					<motion.div
						className='absolute -z-10 drop-shadow-[0_1px_15px_rgba(0,0,0,0.3)]'
						animate={{
							width: `calc(10% + ${scrollPercent * 60}%`,
							height: `calc(10% + ${scrollPercent * 40}%`,
							top: `calc(110% - ${scrollPercent * 60}%)`,
							translateY: `-${scrollPercent * 50}%`
						}}
						transition={{ ease: slowOut, duration: 0.4 }}
					>
						<div className='relative w-full h-full overflow-hidden rounded-lg'>
							<Image
								src={'/sky.png'}
								alt={'sky'}
								width={4000}
								height={4000}
								className='absolute w-full top-1/2 -translate-y-1/2 right-0 transition-[scale] duration-400'
								style={{ scale: 1.7 - scrollPercent * 0.7 }}
							/>
						</div>
					</motion.div>
				</div>
			</div>
		</section>
	)
}

export { ScrollTriggerSection }
