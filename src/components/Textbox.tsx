import { Add } from "../icons/Add"
import { Audio } from "../icons/Audio"
import { Publish } from "../icons/Publish"


export const Textbox = () => {

    const iconStyle = "flex items-center justify-center rounded-full hover:bg-stone-700 p-2 cursor-pointer"

    return <div className="w-full grid grid-cols-[30px_1fr] grid-rows-2 py-3 px-4 bg-stone-900 rounded-3xl   " >
        <div className="col-span-3 row-span-1 flex items-center ">
            <textarea  placeholder="Ask Anything" className=" w-full rounded-3xl px-2  outline-none "/>
        </div>
        <div className="flex justify-center items-center">
            <div className={`${iconStyle}`} >
                <Add size="sm"/>
            </div>
        </div>
        <div className="flex  items-center justify-between px-2">
            <div className="flex items-center gap-1 ">
                <div className={`${iconStyle}`}>
                    <Audio size="sm" />
                </div>
                <div className={`${iconStyle}`}>
                    <Audio size="sm" />
                </div>
            </div>
            <div className={`${iconStyle}`}>
                <Publish size="sm" />
            </div>
        </div>
    </div>
}