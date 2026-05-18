import type { ReactElement } from "react"



export const Wrapper = ({children}:{
    children: ReactElement
}) => {
    return <div className="w-1/2 border-2 rounded-lg border-white/40 p-4 ">
            {children}
    </div>
}