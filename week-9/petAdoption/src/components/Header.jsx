import React from 'react'

const Header = ({message}) => {
  return (
    <div style={{backgroundColor:" rgba(210, 180, 140, 0.5)",padding:"20px",fontSize:"1.5rem",fontWeight:"700"}}>{message}</div>
  )
}

export default Header