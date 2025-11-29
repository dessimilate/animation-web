import { AnimatePresence, motion } from 'framer-motion'
import { type PropsWithChildren } from 'react'

import { NextComponentType } from '@/types/next-component.type'

import { cn } from '@/utils/cn'

function Skeleton({
	className,
	...props
}: React.HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			className={cn('animate-pulse rounded-md bg-neutral-700', className)}
			{...props}
		/>
	)
}

interface IProps extends PropsWithChildren {
	is?: boolean
	skeletonClassname: string
}

const SkeletonWrapper: NextComponentType<IProps> = ({
	children,
	is = true,
	skeletonClassname
}) => {
	return (
		<AnimatePresence mode='wait'>
			{is ? (
				<motion.div
					key='content'
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.25 }}
				>
					{children}
				</motion.div>
			) : (
				<motion.div
					key='skeleton'
					initial={{ opacity: 1 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.25 }}
				>
					<Skeleton className={skeletonClassname} />
				</motion.div>
			)}
		</AnimatePresence>
	)
}

export { SkeletonWrapper }

export { Skeleton }
