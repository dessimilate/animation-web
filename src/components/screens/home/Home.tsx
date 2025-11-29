'use client'

import { NextComponentType } from '@/types/next-component.type'

import { ListTypeSection } from './sections/list-type-section/ListTypeSection'
import { MarqueeSection } from './sections/marquee-section/MarqueeSection'
import { ScrollTriggerSection } from './sections/scroll-trigger-section/ScrollTriggerSection'
import { SliderSection } from './sections/slider-section/SliderSection'
import { ToggleSection } from './sections/toggle-section/ToggleSection'

const Home: NextComponentType = () => {
	return (
		<>
			<ToggleSection />

			<ListTypeSection />

			<ScrollTriggerSection />

			<SliderSection />

			<MarqueeSection />
		</>
	)
}

export { Home }
