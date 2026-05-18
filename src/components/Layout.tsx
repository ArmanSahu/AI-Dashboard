import { Main } from "./Main"
import { NavBar } from "./Navbar"
import { Sidebar } from "./Sidebar"


export const Layout = () => {
    return <div className="bg-primary-bg min-h-screen grid  grid-cols-[250px_1fr] grid-rows-[70px_1fr] ">
      <Sidebar />
      <NavBar />
      <Main />
   </div>
}