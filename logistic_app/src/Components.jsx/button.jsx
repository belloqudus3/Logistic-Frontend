import React from 'react'

const button = ({text, locate}) => {
  return (
    <button className="bg-accent text-background transition-color duration 500 hover:bg-background hover:text-accent relative z-10 rounded py-3 px-6 ">
      <a href={locate}>{text}</a>
    </button>
  )
}

export default button