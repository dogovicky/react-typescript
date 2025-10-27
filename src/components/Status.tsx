import React from 'react'

type StatusProps = {
    status: 'loading' | 'success' | 'error'
}

const Status = ({status}: StatusProps) => {
  let message;
  if(status === 'loading') {
    message = "Loading..."
  } else if(status === 'success') {
    message = "Data fetched successfully!"
  } else if(status === 'error') {
    message = "Error fetching data."
  }

  return (
    <div>
        {message}
    </div>
  )
}

export default Status