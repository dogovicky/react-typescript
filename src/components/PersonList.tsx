import React from 'react'
import type { FullName } from './Person.types'

type PersonListProps = {
    names: FullName[]
}

const PersonList = ({names}: PersonListProps) => {
  return (
    <div>
        <h2>Person List Component</h2>
        <div>{names.map(name => {
            return (
                <h2>{name.firstName} {name.lastName}</h2>
            )
        })}</div>
    </div>
  )
}

export default PersonList