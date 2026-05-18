import type { ReactElement } from "react"

interface HeaderType{
    heading: string,
    subheading: string,
    icon?: ReactElement
}

export const Header = ({heading,subheading,icon}:HeaderType) => {
    return <div className="flex flex-row items-center justify-between">
        <div>
            <p className="text-xl font-semibold">{heading}</p>
            <p className="text-sm font-normal text-gray-400">{subheading}</p>
        </div>
        <div>
            {icon}
        </div>
    </div>
}