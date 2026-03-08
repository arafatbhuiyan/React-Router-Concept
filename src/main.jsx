import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Component/Root/Root.jsx';
import Home from './Component/Home/Home.jsx';
import Mobiles from './Component/Mobile/Mobiles.jsx';
import Laptor from './Component/Laptop/Laptor.jsx';
import User from './Component/User/User.jsx';
import Uaer2 from './Component/User2/Uaer2.jsx';
import UserDrtiles from './Component/UserDetiles/UserDrtiles.jsx';


const userPromiss = fetch('https://jsonplaceholder.typicode.com/users')
.then(res => res.json());


const router = createBrowserRouter([
  {
    path:"/",
    Component: Root,
    children:[
      {index: true , Component:Home},
      {path: "mobile", Component:Mobiles},
      {path: "Laptop", Component:Laptor},
      {
        path:"user",
        loader: () => fetch('https://jsonplaceholder.typicode.com/users'),
        Component:User
        },
        {
          path: "user2",
          element: <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
          <Uaer2 userPromiss={userPromiss}></Uaer2>
          </Suspense>
          },
          {
            path:'user/:userId',
            Component: UserDrtiles
          }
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
