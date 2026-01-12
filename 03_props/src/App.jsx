import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className="parent">
     <Card user='Nidhi' age={30} img='https://images.unsplash.com/photo-1743105351262-3f9e6944920a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDMyfENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D' />
     <Card user='Het Patel' age={19} img='https://plus.unsplash.com/premium_photo-1738794153364-a5824c27f6d7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDMwMnxDRHd1d1hKQWJFd3x8ZW58MHx8fHx8" alt="" ' />
     <Card user='Het Patel' age={19} img='https://images.unsplash.com/photo-1764990189201-8025ff64d981?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDQwfENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D alt="" ' />
    </div>
  )
}

export default App