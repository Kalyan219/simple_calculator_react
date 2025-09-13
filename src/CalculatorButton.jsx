import React from 'react'
import { twMerge } from 'tailwind-merge'

const CalculatorButton = ({children, className, ...rest}) => {
  return (
    <button className={twMerge(
        'bg-gray-200 py-3 aspect-square rounded-2xl shadow-sm text-gray-700 hover:brightness-95 hover:cursor-pointer active:brightness-90 transition-all duration-100 text-3xl',
        className
    )}
    {...rest}
    >
        {children}
    </button>
  )
}

export default CalculatorButton