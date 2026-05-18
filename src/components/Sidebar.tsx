import { Clock } from "../icons/Clock"
import { Deployments } from "../icons/Deployments"
import { Difference } from "../icons/Difference"
import { Docs } from "../icons/Docs"
import { Dropdown } from "../icons/DropDown"
import { Keys } from "../icons/Key"
import { Portal } from "../icons/Portal"
import { SidebarItem } from "./Sidebar-Items"


export const Sidebar = () => {
    return  <div className="col-span-1 row-span-full border-r border-r-gray-400 px-4 py-4 flex flex-col justify-between text-primar-text">
        <div >

            <div className="flex items-center gap-2">
                <div className="rounded-lg p-1 border border-gray-200/40">
                    <Portal size="sm" />
                </div>
                <div className="text-2xl font-semibold ">
                    Sarvam Portal
                </div>
            </div>
            
            <div className="mt-10">
                <p>Playground</p>
                <div className="divide-y divide-white/20">
                    <div className="py-4">
                        <SidebarItem startIcon={<Clock size="sm" />} text="Inference" />
                        <SidebarItem startIcon={<Difference size="sm" />} text="Diff View" />
                        <SidebarItem startIcon={<Clock size="sm" />} text="History" />
                        <SidebarItem startIcon={<Deployments size="sm" />} text="Deployments" />
                    </div>
                    <div className="py-4">
                        <SidebarItem startIcon={<Docs size="sm" />} text="Docs" />
                        <SidebarItem startIcon={<Keys size="sm" />} text="API Keys" />    
                    </div>
                </div>
            </div>

        </div>
        <div>   
            <div className="flex gap-3 items-center pb-2 border border-white/40 rounded-xl p-2">
                <div className="rounded-2xl border border-gray-200/40 text-center px-2 py-0.5 h-fit ">
                A
                </div>
                <div className="flex justify-between items-center px-2 w-full">
                    <div className="leading-5">
                        <p className="font-semibold">Arman</p>
                        <p className="text-sm text-gray-400">Developer</p>
                    </div>
                    <div className="cursor-pointer text-gray-400 hover:text-white">
                        <Dropdown size="sm" />
                    </div>
                </div>
            </div>
        </div>
    </div>
}