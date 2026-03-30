import {app} from "./conf/conf"
import UserContextProvider from "./context/userContextProvider"

import { Outlet } from 'react-router'
import Navbar from './componants/Navbar'
import Footer from './componants/Footer'

function Layout() {
  return (
  <>
    <UserContextProvider>
      <Navbar/>
        <Outlet/>
      <Footer/>
    </UserContextProvider>
  </>
  )
}

export default Layout