import { ButtonHTMLAttributes, forwardRef } from 'react'

import { cn } from '@/utils/cn'

interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	isNoStyled?: boolean
}

const Button = forwardRef<HTMLButtonElement, IButtonProps>(
	({ className, isNoStyled = false, ...props }, ref) => {
		return (
			<button
				className={cn(
					{
						'px-6 py-2 bg-primary text-white rounded-xl hover:bg-primary/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors':
							!isNoStyled
					},
					className
				)}
				ref={ref}
				{...props}
			/>
		)
	}
)
Button.displayName = 'Button'

export { Button }
