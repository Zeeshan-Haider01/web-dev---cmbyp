import './App.css'
import Home from './Home'
import Contact from './Contact'
import About from './About'
import NotFound from './NotFound'

function App(){
  if(window.location.pathname === '/'){
    return <Home />
  }else if(window.location.pathname === '/about'){
    return <About />
  }else if(window.location.pathname === '/contact'){
    return <Contact />
  }else{
    return <NotFound />
  }
}

export default App
