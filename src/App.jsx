import { useState } from 'react'
import './App.css'
import MainPage from './Mainpage'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Cypher1 from './Cypher1'
import Cypher2 from './Cypher2'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>

     <BrowserRouter>
     <Routes>
      <Route path='/' element={<MainPage/>}></Route>
      <Route path='/cypher1' element={<Cypher1/>}></Route>
       <Route path='/cypher2' element={<Cypher2/>}></Route>
      </Routes>
     
     </BrowserRouter>
    </>
  )
}

export default App
