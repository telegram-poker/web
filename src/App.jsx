import { useState, useEffect } from 'react'
import Home from './Home'
import Project from './Project'
import AKBot from './AKBot'
import Swap from './Swap'
import Listing from './Listing'
import Building from './Building'    

function App() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  if (path === '/project') {
    return <Project />
  }
  if (path === '/akbot') {
    return <AKBot />
  }
  if (path === '/swap') {
    return <Swap />
  }
  if (path === '/listing') {
    return <Listing />
  }
  if (path === '/building') {
    return <Building />
  }
  return <Home />
}

export default App
