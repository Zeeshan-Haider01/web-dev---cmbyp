import './App.css'
import Home from './Home'
import Contact from './Contact'
import About from './About'
import NotFound from './NotFound'
import Shop from "./Shop"

function App(){
  if(window.location.pathname === '/'){
    return <Home />
  }else if(window.location.pathname === '/about'){
    return <About />
  }else if(window.location.pathname === '/contact'){
    return <Contact />
  }else if(window.location.pathname === '/shop'){
    return <Shop />
  }
  else{
    return <NotFound />
  }
}

export default App
