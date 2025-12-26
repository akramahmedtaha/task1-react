import './App.css'
import Layout from './Layout/Layout'
import Home from './Component/Home/Home'
import About from './Component/About/About'
import Portfolio from './Component/Portfolio/Portfolio'
import Contact from './Component/Contact/Contact'
import Notfound from './Component/Notfound/Notfound'  

import { createBrowserRouter, RouterProvider } from 'react-router-dom'

let routers = createBrowserRouter([
  {path:'',element:<Layout />,children:[
    {index:true,element:<Home />},
    {path:'about',element:<About />},
    {path:'portfolio',element:<Portfolio />},
    {path:'contact',element:<Contact />},
    {path:'*',element:<Notfound />},
  ]}
])

function App() {
  

  return (
    <>
     <RouterProvider router={routers}/>

    </>
  )
}

export default App
