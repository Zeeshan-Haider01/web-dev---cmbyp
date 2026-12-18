import './App.css'
import Home from './Home'
import Contact from './Contact'
import About from './About'
import NotFound from './NotFound'
import Shop from "./Shop"
import { BrowserRouter, Route, Routes } from 'react-router'
// npm install react-router
function App(){
  return(
  <BrowserRouter>
    <Routes>
          <Route path='/' element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
  )

  // if(window.location.pathname === '/'){
  //   return <Home />
  // }else if(window.location.pathname === '/about'){
  //   return <About />
  // }else if(window.location.pathname === '/contact'){
  //   return <Contact />
  // }else if(window.location.pathname === '/shop'){
  //   return <Shop />
  // }
  // else{
  //   return <NotFound />
  // }
}

export default App
