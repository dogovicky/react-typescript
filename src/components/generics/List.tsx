import React from 'react'

type ListProps<T> = {
    items: T[];
    onClick: (value: T) => void
}

const List = <T extends string | number>({items, onClick}: ListProps<T>) => {
  return (
    <>
        <h2>List of items</h2>
        {items.map((item, index) => {
            return (
                <div key={index} onClick={() => onClick(item)}>
                    {item}
                </div>
            )
        })}
    </>
  )
}

export default List