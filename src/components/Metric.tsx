import type { ReactElement } from "react"



export const Metric = ({icon,heading,subheading}:{
    icon: ReactElement,
    heading: string | number,
    subheading: string
}) => {
    return <div className="py-4 px-5 border border-white/40 rounded-xl flex items-center gap-4 ">
        <div className="bg-stone-800 p-2 rounded-full">
            {icon}
        </div>
        <div>
            <p className="text-lg font-semibold">
                {heading}
            </p>
            <p className="text-sm text-gray-400">
                {subheading}
            </p>
        </div>
    </div>
}