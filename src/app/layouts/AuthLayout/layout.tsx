import React from 'react'

interface Props {
    children:React.ReactNode
}

export default function AuthLayout({children}:Props) {
  return (
    <>
    <div>
      AuthLayout navvvv
    </div>
      {children}
    <h2>footer</h2>
    </>
  )
}
