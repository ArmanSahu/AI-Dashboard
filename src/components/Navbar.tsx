import { NavbarItem } from "./Navbar-Items"


export const NavBar = () => {
    return <nav className="flex justify-between border-b border-white/40 items-center px-10">
        <div className="flex gap-6">
            <NavbarItem text="Playground" />
            <NavbarItem text="Models" />
            <NavbarItem text="Deployments" />
        </div>
        <div>
            <p className="text-white rounded-2xl border border-white px-2 py-0.5 cursor-pointer" >
               A
            </p>
        </div>
    </nav>
}