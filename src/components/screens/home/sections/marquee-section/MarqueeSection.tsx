'use client'

import { Anton } from 'next/font/google'
import { useEffect, useState } from 'react'

import { NextComponentType } from '@/types/next-component.type'

import { URLS } from '@/config/urls.config'

import { cn } from '@/utils/cn'
import { useSectionStore } from '@/utils/store/sectionStore'

const font = Anton({
	subsets: ['latin'],
	weight: ['400']
})

const MarqueeSection: NextComponentType = () => {
	const deg = 10
	const scrollToMoveCoefficient = 0.15

	const { setRef, refs } = useSectionStore()

	const [scrolled, setScrolled] = useState(0)

	useEffect(() => {
		const block = refs[URLS.HOME_ANCHORS.MARQUEE]
		if (!block) return

		const updateDistance = () => {
			const { top } = block.getBoundingClientRect()

			setScrolled(-top)
		}

		window.addEventListener('scroll', updateDistance)
		updateDistance()

		return () => window.removeEventListener('scroll', updateDistance)
	}, [refs])

	return (
		<section
			id={URLS.HOME_ANCHORS.MARQUEE}
			className={cn(
				'w-full min-h-screen scroll-mt-20 relative -z-10',
				font.className
			)}
			ref={el => setRef(URLS.HOME_ANCHORS.MARQUEE, el)}
		>
			{/** 1 */}
			<div
				className='absolute w-2/1 top-30 left-1/2 bg-main-text text-main-section py-2 text-[300px] leading-none flex justify-center shadow-center-md text-nowrap'
				style={{
					rotate: `${deg}deg`,
					translate: `calc(cos(${deg}deg) * calc(-60% + ${scrolled * scrollToMoveCoefficient}px)) calc(sin(${deg}deg) * calc(-50% + ${scrolled * scrollToMoveCoefficient}px))`
				}}
			>
				<span>LOREM IPSUM</span>
				<div className='-translate-y-5'>🤨</div>
				<span>DOLOR SIT AMET</span>
			</div>

			{/** 2 */}
			<div
				className='absolute w-2/1 top-110 left-1/2 bg-main-text text-main-section py-2 text-[300px] leading-none flex justify-center shadow-center-md text-nowrap'
				style={{
					rotate: `${-deg}deg`,
					translate: `calc(cos(${-deg}deg) * calc(-50% - ${scrolled * scrollToMoveCoefficient}px)) calc(sin(${-deg}deg) * calc(-50% - ${scrolled * scrollToMoveCoefficient}px))`
				}}
			>
				<span>LOREM IPSUM</span>
				<div className='-translate-y-5'>😑</div>
				<span>DOLOR SIT AMET</span>
			</div>

			{/** 3 */}
			{/* <div
				className='absolute w-2/1 top-110 left-1/2 bg-main-text text-main-section py-2 text-[300px] leading-none flex justify-center shadow-center-md text-nowrap'
				style={{
					rotate: `-${3 * deg}deg`,
					translate: `calc(cos(${3 * deg}deg) * calc(-50% - ${scrolled * scrollToMoveCoefficient * 2}px)) calc(sin(${3 * deg}deg) * calc(-50% - ${scrolled * scrollToMoveCoefficient * 2}px))`
				}}
			>
				<span>LOREM IPSUM</span>
				<div className='-translate-y-5'>😑</div>
				<span>DOLOR SIT AMET</span>
			</div> */}

			{/** 4 */}
			{/* <div
				className='absolute w-2/1 top-20 left-1/2 bg-main-text text-main-section py-2 text-[300px] leading-none flex justify-center shadow-center-md text-nowrap'
				style={{
					rotate: `${-4 * deg}deg`,
					translate: `calc(cos(-${-4 * deg}deg) * calc(-50% - ${scrolled * scrollToMoveCoefficient}px)) calc(sin(-${-4 * deg}deg) * calc(-50% - ${scrolled * scrollToMoveCoefficient}px))`
				}}
			>
				<span>LOREM IPSUM</span>
				<div className='-translate-y-5'>😑</div>
				<span>DOLOR SIT AMET</span>
			</div> */}
		</section>
	)
}

export { MarqueeSection }
