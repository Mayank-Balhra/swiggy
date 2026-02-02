import {createBrowserRouter, RouterProvider} from "react-router-dom"
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import ErrorPage from "./Pages/ErrorPage";
import ResInfo from "./Components/ResInfo";
import Body from "./Components/Body";

const App = () => {
 
    



  const routes = createBrowserRouter([
    

      {
      path:"/",
      element:<Home/>,
      errorElement:<ErrorPage/>,
      children:[
        {
        path:"/",
        element:<Body/>
      },
      {
        path:"/about",
        element:<About/>
      },
      {
        path:"/contact",
        element:<Contact/>
      },
      {
        path:"/menu/:id",
        element:<ResInfo/>
      }
      ]

    }
    ]  )
  return(
    <>
    
    <RouterProvider router={routes}/>
  
  </>
  )
}

export default App

