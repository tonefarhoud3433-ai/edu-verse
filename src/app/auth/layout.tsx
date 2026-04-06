import React from 'react'
import AuthLayout from '../layouts/AuthLayout/layout'

interface Props {
    children:React.ReactNode
}

export default function layout({children}:Props) {
  return (
    <div>
      <AuthLayout>
        {children}
      </AuthLayout>
    </div>
  )
}
