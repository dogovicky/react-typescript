import React from 'react'

type ContainerProps = {
    styles: React.CSSProperties
}

const Container = ({styles}: ContainerProps) => {
  return (
    <div style={styles}>
        Text goes here
    </div>
  )
}

export default Container