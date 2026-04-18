import React from 'react'
export const Button = ({children, className='', variant='default', size='md', ...props}: any) => {
  const base = 'inline-flex items-center justify-center rounded-md px-3 py-2'
  const v = variant === 'ghost' ? 'bg-transparent' : 'bg-pink-600 text-white'
  return <button className={`${base} ${v} ${className}`} {...props}>{children}</button>
}
export default Button
