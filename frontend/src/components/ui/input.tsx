import React from 'react'
export const Input = (props:any) => <input {...props} className={`border rounded px-3 py-2 ${props.className||''}`} />
export default Input
