'use client'

import { shuffle } from 'lodash'
import { Anton } from 'next/font/google'
import { useEffect, useRef, useState } from 'react'
import useMeasure from 'react-use-measure'

import { NextComponentType } from '@/types/next-component.type'

import { URLS } from '@/config/urls.config'

import { cn } from '@/utils/cn'
import { useSectionStore } from '@/utils/store/sectionStore'

import { ListTypeElement } from './ListTypeElement'
import { elements } from './list-type.data'
import { ListType } from './list-type.type'

const ListTypeSection: NextComponentType = () => {
	const { setRef } = useSectionStore()

	const isFirstRender = useRef(true)

	const [listType, setListType] = useState<ListType>('horizontal')
	const [listArray, setListArray] = useState(elements)

	console.log(listType)

	useEffect(() => {
		if (isFirstRender.current) {
			isFirstRender.current = false
			return
		}

		setListArray(shuffle(elements))
	}, [listType])

	return (
		<section
			id={URLS.HOME_ANCHORS.LIST_TYPE_CHANGE}
			className='w-full min-h-screen scroll-mt-20 pt-20 flex flex-col items-center'
			ref={el => setRef(URLS.HOME_ANCHORS.LIST_TYPE_CHANGE, el)}
		>
			<div className='flex font-bold gap-6 mb-4'>
				<button
					onClick={() =>
						setListType(listType =>
							listType === 'vertical' ? 'horizontal' : 'vertical'
						)
					}
					className={cn('rounded-sm px-2 py-0.5 transition-colors', {
						['bg-main-text text-main-section']: listType === 'vertical'
					})}
				>
					Horizontal
				</button>
				<button
					onClick={() =>
						setListType(listType =>
							listType === 'horizontal' ? 'vertical' : 'horizontal'
						)
					}
					className={cn('rounded-sm px-2 py-0.5 transition-colors', {
						['bg-main-text text-main-section']: listType === 'horizontal'
					})}
				>
					Vertical
				</button>
			</div>

			{/* Elements */}
			<div
				className={cn(
					'animate-fade-in gap-8 transition-all w-full max-w-350 px-10 grid',
					listType === 'vertical' ? 'grid-cols-2' : 'grid-cols-3'
				)}
			>
				{listArray.map(({ image, title }, i) => (
					<ListTypeElement
						key={title}
						{...{ title, image, i, listType }}
					/>
				))}
			</div>
		</section>
	)
}

export { ListTypeSection }
