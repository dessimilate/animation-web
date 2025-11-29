'use client'

import { useState } from 'react'

import { NextComponentType } from '@/types/next-component.type'

import { URLS } from '@/config/urls.config'

import { useSectionStore } from '@/utils/store/sectionStore'

import { ToggleCheckbox } from './ToggleCheckbox'
import { ToggleHeader } from './ToggleHeader'
import { ToggleLines } from './ToggleLines'
import { ToggleParagraph } from './ToggleParagraph'

const ToggleSection: NextComponentType = () => {
	const { setRef } = useSectionStore()
	const [isChecked, setIsChecked] = useState(false)

	return (
		<section
			id={URLS.HOME_ANCHORS.TOGGLE}
			className='min-h-screen w-full scroll-mt-20 flex flex-col items-center relative overflow-hidden pb-100 pt-20'
			ref={el => setRef(URLS.HOME_ANCHORS.TOGGLE, el)}
		>
			<ToggleHeader isChecked={isChecked} />

			<ToggleCheckbox
				isChecked={isChecked}
				setIsChecked={setIsChecked}
			/>

			<ToggleParagraph isChecked={isChecked} />

			<ToggleLines isChecked={isChecked} />
		</section>
	)
}

export { ToggleSection }
