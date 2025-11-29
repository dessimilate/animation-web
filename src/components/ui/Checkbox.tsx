import { InputHTMLAttributes, PropsWithChildren, forwardRef } from 'react'

import { NextComponentType } from '@/types/next-component.type'

interface ICheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
	checked: boolean
	labelClassName?: string
}

const Checkbox: NextComponentType<ICheckboxProps> = ({
	id,
	checked,
	children,
	style,
	labelClassName,
	...rest
}) => {
	return (
		<label
			htmlFor={id}
			className={labelClassName}
			style={style}
		>
			<input
				id={id}
				type='checkbox'
				checked={checked}
				{...rest}
			/>
			{children}
		</label>
	)
}

export { Checkbox }
