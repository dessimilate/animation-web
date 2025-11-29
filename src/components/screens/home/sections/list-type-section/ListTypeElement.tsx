'use client'

import { motion } from 'framer-motion'
import { Anton } from 'next/font/google'
import Image from 'next/image'
import { Ref } from 'react'

import { NextComponentType } from '@/types/next-component.type'

import { slowOut } from '@/config/timing-function'

import { cn } from '@/utils/cn'

import { ListType } from './list-type.type'

const font = Anton({
	subsets: ['latin'],
	weight: ['400']
})

interface IProps {
	title: string
	image: string
	listType: ListType
	i: number
}

const ListTypeElement: NextComponentType<IProps> = ({
	title,
	image,
	i,
	listType
}) => {
	return (
		<motion.div
			key={title}
			layout
			transition={{ duration: 0.3, ease: slowOut, bounce: 0 }}
			initial={{ aspectRatio: 0.65 }}
			animate={{ aspectRatio: listType === 'vertical' ? 1.7 : 0.65 }}
			className='group rounded-xl flex p-6 relative overflow-hidden w-full drop-shadow-black shadow-xl hover:scale-110 transition-[scale]'
		>
			<div className='flex flex-col flex-1 items-start justify-between text-main-section'>
				<div className='bg-main-text/60 px-1.5 py-0.5 rounded-sm text-sm leading-none drop-shadow-md drop-shadow-black'>
					{(i + 1).toString().padStart(2, '0')}
				</div>

				<div>
					<div
						className={cn(
							'text-5xl uppercase drop-shadow-md drop-shadow-main-section text-main-text',
							font.className
						)}
					>
						{title}
					</div>

					<div
						className={cn(
							'text-3xl uppercase drop-shadow-md drop-shadow-main-text',
							font.className
						)}
					>
						{title}
					</div>
				</div>
			</div>

			<Image
				src={image}
				alt={title}
				width={2000}
				height={2000}
				className='object-cover absolute h-full w-full -z-10 top-0 left-0 scale-110 group-hover:scale-100 transition-[scale]'
			/>
		</motion.div>
	)
}

export { ListTypeElement }
