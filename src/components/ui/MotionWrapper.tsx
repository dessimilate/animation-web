import { AnimatePresence, motion } from 'framer-motion'
import { type ReactNode } from 'react'

import { NextComponentType } from '@/types/next-component.type'

interface IProps {
	is?: boolean
	firstChildren: ReactNode
	secondChildren: ReactNode
}

const MotionWrapper: NextComponentType<IProps> = ({
	is = true,
	firstChildren,
	secondChildren
}) => {
	return (
		<AnimatePresence
			mode='wait'
			initial={false}
		>
			{is ? (
				<motion.div
					key='firstChildren'
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.1 }}
				>
					{firstChildren}
				</motion.div>
			) : (
				<motion.div
					key='secondChildren'
					initial={{ opacity: 1 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.1 }}
				>
					{secondChildren}
				</motion.div>
			)}
		</AnimatePresence>
	)
}

export { MotionWrapper }
