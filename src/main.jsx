import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Component/Root/Root.jsx';
import Home from './Component/Home/Home.jsx';
import Mobiles from './Component/Mobile/Mobiles.jsx';
import Laptor from './Component/Laptop/Laptor.jsx';

const router = createBrowserRouter([
  {
    path:"/",
    Component: Root,
    children:[
      {index: true , Component:Home},
      {path: "mobile", Component:Mobiles},
      {path: "Laptop", Component:Laptor}
    ]
  },
  
  {
    path:"about",
    element: <div>About me here </div>
  },
  {
    path: "Blogs",
    element: <div>My all Blogs</div>
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
