import React from 'react'
import ToDoContainer from './components/ToDo-Container/ToDoContainer'

const App = () => {
  const url = 'http://localhost:4000'
  return (
    <div className='app'>
        <ToDoContainer url={url} />
    </div>
  )
}

export default App
