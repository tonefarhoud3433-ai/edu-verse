import React from 'react'

interface Props {
    children:React.ReactNode
}

export default function MasterLayout({children}:Props) {
  return (
    <>
    <div>
      MasterLayout
    </div>
      {children}
    <h2>footer</h2>
    </>
  )
}
