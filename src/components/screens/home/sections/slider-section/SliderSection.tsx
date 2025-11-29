'use client'

import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Anton } from 'next/font/google'
import Image from 'next/image'
import { useState } from 'react'

import { NextComponentType } from '@/types/next-component.type'

import { slowOut } from '@/config/timing-function'
import { URLS } from '@/config/urls.config'

import { cn } from '@/utils/cn'
import { useSectionStore } from '@/utils/store/sectionStore'

import { SliderProgressbar } from './SliderProgressbar'
import { data as slides } from './slider.data'

const font = Anton({
	subsets: ['latin'],
	weight: ['400']
})

const SliderSection: NextComponentType = () => {
	const doubledSlides = [...slides, ...slides]
	const slideWidth = 80
	const oneSlideArrayWidth = slides.length * slideWidth
	const initialSlideIndex = 2
	const initialOffset = -oneSlideArrayWidth - initialSlideIndex * slideWidth
	const baseX = useMotionValue(initialOffset)

	const { setRef } = useSectionStore()

	const [currentSlide, setCurrentSlide] = useState(initialSlideIndex)
	const [baseXNext, setBaseXNext] = useState(initialOffset)

	// Next Slide
	const next = () => {
		if (
			slides.length - 1 - currentSlide <= 2 &&
			baseXNext < -oneSlideArrayWidth
		) {
			animate(baseX, baseXNext + oneSlideArrayWidth, {
				duration: 0,
				onComplete: () => {
					animate(baseX, baseXNext + oneSlideArrayWidth - slideWidth, {
						duration: 0.4,
						ease: slowOut
					})
				}
			})
			setBaseXNext(baseXNext + oneSlideArrayWidth - slideWidth)
		} else {
			animate(baseX, baseXNext - slideWidth, {
				duration: 0.4,
				ease: slowOut
			})
			setBaseXNext(baseXNext - slideWidth)
		}

		setCurrentSlide(prev => (prev + 1) % slides.length)
	}

	// Previous Slide
	const prev = () => {
		if (currentSlide < 2 && baseXNext > -oneSlideArrayWidth) {
			animate(baseX, baseXNext - oneSlideArrayWidth, {
				duration: 0,
				onComplete: () => {
					animate(baseX, baseXNext - oneSlideArrayWidth + slideWidth, {
						duration: 0.4,
						ease: slowOut
					})
				}
			})
			setBaseXNext(baseXNext - oneSlideArrayWidth + slideWidth)
		} else {
			animate(baseX, baseXNext + slideWidth, {
				duration: 0.4,
				ease: slowOut
			})
			setBaseXNext(baseXNext + slideWidth)
		}

		setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length)
	}

	// Go to Target Slide
	const toTargetSlide = (targetSlide: number) => {
		const right = (targetSlide - currentSlide + slides.length) % slides.length
		const left = (currentSlide - targetSlide + slides.length) % slides.length

		if (right < left) {
			// Go Right
			if (
				(slides.length - 1 - targetSlide <= 2 || targetSlide < currentSlide) &&
				baseXNext < -oneSlideArrayWidth
			) {
				animate(baseX, baseXNext + oneSlideArrayWidth, {
					duration: 0,
					onComplete: () => {
						animate(
							baseX,
							baseXNext + oneSlideArrayWidth - slideWidth * right,
							{
								duration: 0.4,
								ease: slowOut
							}
						)
					}
				})
				setBaseXNext(baseXNext + oneSlideArrayWidth - slideWidth * right)
			} else {
				animate(baseX, baseXNext - slideWidth * right, {
					duration: 0.4,
					ease: slowOut
				})
				setBaseXNext(baseXNext - slideWidth * right)
			}
		} else {
			// Go Left
			if (
				(targetSlide <= 2 || targetSlide > currentSlide) &&
				baseXNext > -oneSlideArrayWidth
			) {
				animate(baseX, baseXNext - oneSlideArrayWidth, {
					duration: 0,
					onComplete: () => {
						animate(baseX, baseXNext - oneSlideArrayWidth + slideWidth * left, {
							duration: 0.4,
							ease: slowOut
						})
					}
				})
				setBaseXNext(baseXNext - oneSlideArrayWidth + slideWidth * left)
			} else {
				animate(baseX, baseXNext + slideWidth * left, {
					duration: 0.4,
					ease: slowOut
				})
				setBaseXNext(baseXNext + slideWidth * left)
			}
		}

		setCurrentSlide(targetSlide)
	}

	const x = useTransform(baseX, v => `${v}vw`)

	return (
		<section
			id={URLS.HOME_ANCHORS.SLIDER}
			className='w-full min-h-screen scroll-mt-20'
			ref={el => setRef(URLS.HOME_ANCHORS.SLIDER, el)}
		>
			<SliderProgressbar percent={((currentSlide + 1) / slides.length) * 100} />

			<motion.div
				className='mb-10 flex w-fit'
				style={{ x }}
			>
				{doubledSlides.map(({ image, title, adjective }, i) => (
					<div
						key={`slider-${i}`}
						className='mx-[5vw] aspect-[1.8] w-[70vw] transition-colors rounded-md overflow-hidden first:ml-[15vw] relative'
					>
						<div className='h-full flex flex-col justify-between items-start p-10'>
							<div className='bg-main-text/50 px-1.5 py-0.5 rounded-sm drop-shadow-md drop-shadow-black text-main-section leading-none'>
								{adjective}
							</div>

							<div>
								<h4
									className={cn(
										'uppercase text-5xl ml-4 mb-2 text-main-section drop-shadow-md drop-shadow-main-text',
										font.className
									)}
								>
									{title}
								</h4>
								<p className='bg-main-text/70 max-w-85/100 text-main-section rounded-sm py-1 px-3'>
									Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
									do eiusmod tempor incididunt ut labore et dolore magna aliqua.
								</p>
							</div>
						</div>

						<Image
							src={image}
							alt={title}
							width={2000}
							height={2000}
							className='object-cover absolute h-full w-full -z-10 top-0'
						/>
					</div>
				))}
			</motion.div>

			<div className='flex justify-center items-center gap-5'>
				<ChevronLeft
					className='h-8 w-8 text-main-text hover:text-main-text/80 transition-colors'
					onClick={prev}
					strokeWidth={3}
				/>

				<div className='flex gap-5'>
					{slides.map((_, i) => (
						<div
							key={`slider-number-${i}`}
							className={cn(
								'h-4 w-4 rounded-full transition-colors',
								i === currentSlide ? 'bg-main-text' : 'bg-main-text/10'
							)}
							onClick={() => toTargetSlide(i)}
						/>
					))}
				</div>

				<ChevronRight
					className='h-8 w-8 text-main-text hover:text-main-text/80 transition-colors'
					onClick={next}
					strokeWidth={3}
				/>
			</div>
		</section>
	)
}

export { SliderSection }
