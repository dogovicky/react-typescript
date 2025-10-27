import React from 'react'

type HeadingProps = {
    children: React.ReactNode
}

const Heading = ({children}: HeadingProps) => {
  return (
    <div>
       {children}
    </div>
  )
}

export default Heading