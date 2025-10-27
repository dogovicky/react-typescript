import React from 'react'
import type Greet from '../Greet'

// extracting prop types and using them in other components

const CustomComponent = (props: React.ComponentProps<typeof Greet>) => {
  return (
    <div>
        {props.name} 
    </div>
  )
}

export default CustomComponent