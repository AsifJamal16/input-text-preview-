import React, { useState } from 'react'
import './InputPriview.css'

const InputPriview = () => {
  const [text, setText] = useState('')

  function handleChange(e) {
    setText(e.target.value)
  }

  return (
    <>
      <div className="con">
        <div className="inputsection">
          <textarea
            maxlength="150"
            placeholder="Enter message"
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="message">
          <p>{text}</p>
        </div>
      </div>
    </>
  )
}

export default InputPriview