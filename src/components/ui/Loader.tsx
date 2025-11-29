import { LoaderCircle } from 'lucide-react'
import type { PropsWithChildren } from 'react'

import type { NextComponentType } from '@/types/next-component.type'

interface ILoaderProps {
	size?: number
}

interface ILoadingComponentProps extends PropsWithChildren {
	isLoading?: boolean
}

const Loader: NextComponentType<ILoaderProps> = ({ size }) => {
	return (
		<LoaderCircle
			className='animate-spin text-white'
			size={size || 20}
		/>
	)
}

const LoadingComponent: NextComponentType<ILoadingComponentProps> = ({
	isLoading = true,
	children
}) => {
	return (
		<div className='flex justify-center items-center'>
			{isLoading ? <Loader /> : children}
		</div>
	)
}

export { Loader, LoadingComponent }
