import React from 'react'
import type { PersonProps } from './Person.types.ts'

const Person = ({fullName}: PersonProps) => {
  return (
    <div>
        <h2>{fullName.firstName} {fullName.lastName}</h2>
    </div>
  )
}

export default Person