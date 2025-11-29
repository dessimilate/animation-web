import { HTMLAttributes, forwardRef } from 'react'

import { cn } from '@/utils/cn'

interface IHeadingProps extends HTMLAttributes<HTMLHeadingElement> {
	level?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'

	isNoStyled?: boolean
}

const Heading = forwardRef<HTMLHeadingElement, IHeadingProps>(
	({ className, level = 'h1', isNoStyled = false, ...props }, ref) => {
		const Tag = level

		return (
			<Tag
				className={cn(
					{
						'font-bold leading-tight tracking-tight': !isNoStyled,
						'text-5xl': !isNoStyled && level === 'h1',
						'text-4xl': !isNoStyled && level === 'h2',
						'text-3xl': !isNoStyled && level === 'h3',
						'text-2xl': !isNoStyled && level === 'h4',
						'text-xl': !isNoStyled && level === 'h5',
						'text-lg': !isNoStyled && level === 'h6'
					},
					className
				)}
				ref={ref}
				{...props}
			/>
		)
	}
)
Heading.displayName = 'Heading'

export { Heading }
