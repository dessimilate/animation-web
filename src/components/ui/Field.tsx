import { LucideIcon } from 'lucide-react'
import { forwardRef, useState } from 'react'
import type { InputHTMLAttributes } from 'react'
import type { FieldError } from 'react-hook-form'

import { cn } from '@/utils/cn'

export interface IFieldProps extends InputHTMLAttributes<HTMLInputElement> {
	placeholder: string
	error?: FieldError
	Icon?: LucideIcon
}

const Field = forwardRef<HTMLInputElement, IFieldProps>(
	({ error, style, className, Icon, ...rest }, ref) => {
		const [isFocused, setIsFocused] = useState(false)

		return (
			<label
				className={cn(
					{ [className || '']: className },
					'flex items-center relative border-2 px-4 py-1.5 rounded-xl border-inactive group focus-within:border-white transition-colors',
					{ 'focus-within:border-error': error }
				)}
				style={style}
			>
				{Icon && (
					<Icon
						className={cn(
							'text-inactive text-sm w-4 h-4 mr-2 mt-1 transition-colors group-focus-within:text-white',
							{ 'group-focus-within:text-error': error }
						)}
					/>
				)}

				<input
					className={cn(
						'outline-none placeholder:text-inactive text-inactive bg-transparent transition-colors w-full group-focus-within:text-white group-focus-within:placeholder-white placeholder:transition-colors',
						{
							'group-focus-within:text-error group-focus-within:placeholder-error':
								error
						}
					)}
					{...{ ref, ...rest }}
					readOnly
					onFocus={e => {
						e.target.removeAttribute('readonly')
						setIsFocused(true)
					}}
					onBlur={() => setIsFocused(false)}
				/>

				{error && isFocused && (
					<div className='absolute text-xs text-inactive top-[calc(100%+1px)] left-5 group-focus-within:text-error'>
						{error.message}
					</div>
				)}
			</label>
		)
	}
)

export { Field }
