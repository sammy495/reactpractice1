import React from 'react'

const User = (props) => {
  return (
    <div style={{ color: 'white', backgroundColor: 'black' }}>
      USER{props.name}
    </div>
  )
}

export default User