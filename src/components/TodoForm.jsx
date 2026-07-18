import React from 'react'
import { useState } from 'react'
import { ACTIONS } from '../reducers/taskReducer'

export const TodoForm = ({ dispatch }) => {
  const [text, setText] = useState("")

  const handleSubmit = event => {
    event.preventDefault()
    if (!text.trim()) return

    dispatch({ type: ACTIONS.ADD_TODO, payload: text })
    setText("")
  }

  return (
    <form onSubmit={handleSubmit} className='flex gap-2 mb-6'>
      <input type="text" placeholder='Нова задача...' value={text} onChange={event => setText(event.target.value)} className='flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-800' />
      <button type='submit' className='px-5 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition'>Додати</button>
      
    </form>
  )
}
