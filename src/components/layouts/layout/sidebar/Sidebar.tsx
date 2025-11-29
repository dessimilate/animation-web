import { useEffect, useRef, useState } from 'react'

import { NextComponentType } from '@/types/next-component.type'

import { URLS } from '@/config/urls.config'

import { useSectionStore } from '@/utils/store/sectionStore'

import { SidebarElement } from './SidebarElement'

const Sidebar: NextComponentType = () => {
	const [hovered, setHovered] = useState<string | null>(null)
	const [active, setActive] = useState<string | null>(URLS.HOME_ANCHORS.TOGGLE)

	const anchors: { title: string; href: string }[] = [
		{ title: 'Toggle', href: URLS.HOME_ANCHOR_TOGGLE },
		{ title: 'List Type', href: URLS.HOME_ANCHOR_LIST_TYPE_CHANGE },
		{ title: 'Scroll', href: URLS.HOME_ANCHOR_SCROLL_TRIGGER },
		{ title: 'Slider', href: URLS.HOME_ANCHOR_SLIDER },
		{ title: 'Marquee', href: URLS.HOME_ANCHOR_MARQUEE }
	]

	const { refs } = useSectionStore()

	useEffect(() => {
		const elements = Object.values(refs).filter(Boolean) as HTMLElement[]

		if (!elements.length) return

		const observer = new IntersectionObserver(
			entries => {
				entries.forEach(entry => {
					const id = entry.target.getAttribute('id')
					if (entry.isIntersecting && id) {
						setActive(id)
					}
				})
			},
			{ threshold: 0.5, rootMargin: '0px 0px -30% 0px' }
		)

		elements.forEach(el => observer.observe(el))

		return () => {
			elements.forEach(el => observer.unobserve(el))
			observer.disconnect()
		}
	}, [refs])

	return (
		<aside className='fixed top-0 left-0 w-full h-20 flex items-center justify-center z-100'>
			<div className='flex items-center gap-6 p-2 rounded-lg bg-main-section'>
				{anchors.map(anchor => {
					const id = anchor.href.split('#').at(-1)
					const isActive =
						id === hovered
							? true
							: id === active && hovered === null
								? true
								: false

					return (
						<SidebarElement
							key={anchor.title}
							title={anchor.title}
							href={anchor.href}
							setHovered={setHovered}
							isActive={isActive}
						/>
					)
				})}
			</div>
		</aside>
	)
}

export { Sidebar }
