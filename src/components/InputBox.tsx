import type { ReactElement } from "react"
import type { InputType } from "../types/input-types";




export const Inputbox = ({icon,text,type,input,onClick}:{
    icon: ReactElement,
    text: string,
    type?: InputType,
    onClick: () => void,
    input?: InputType
}) => {
    const isActive = type && type === input;
    return <div onClick={onClick} className={`px-4 py-1.5 flex items-center gap-2 rounded-lg cursor-pointer ${isActive? "bg-white/90 text-black": "bg-gray-400/40 text-primar-text hover:bg-white/90 hover:text-black"}`}>
        <div>
            {icon}
        </div>
        <p>
            {text}
        </p>
    </div>
}