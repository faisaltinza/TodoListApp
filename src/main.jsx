import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider,createBrowserRouter, Route, Routes } from 'react-router'
import Layout from './Layout.jsx'
import Login from './componants/Login.jsx'
import Signup from './componants/Signup.jsx'
import TodoForm from './componants/Todoform.jsx'
import TodoList from './componants/Todolist.jsx'
import Home from './pages/Home.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children: [
      {
        path: "/login",
        element: <Login/>
      },
      {
        path: "/signup",
        element: <Signup/>,
      },
      {
        path: "/",
        element: <Home/>,
      },
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
