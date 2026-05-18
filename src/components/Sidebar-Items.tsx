import type { ReactElement } from "react"

interface ItemType{
    startIcon: ReactElement,
    text: string
}

export const SidebarItem = ({
    startIcon,text
}: ItemType) => {
    return <div className="flex items-center py-2 gap-3 hover:bg-gray-200/20 px-2 cursor-pointer rounded-lg text-gray-400 hover:text-white my-1 font-semibold ">
        <div>
            {startIcon}
        </div>
        <div> 
            {text}
        </div>
    </div>
}