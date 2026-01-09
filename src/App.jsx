
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Layout from './components/Layout'
import Info from './pages/Info'
import Blog from './pages/Blog'

function App() {
  

  return (
    <>
        {/* <Header /> */}
        <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
              <Route path='/' element={<Info />}></Route>
              <Route path='/blog' element={<Blog />}></Route>
          </Route>
        </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
