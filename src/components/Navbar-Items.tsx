

export const NavbarItem = ({text}:{
    text: string
}) => {
    return <div className="text-center py-2 text-gray-400 hover:text-white hover:bg-gray-200/20 active:text-white active:bg-gray-200/20 px-2 cursor-pointer rounded-lg  my-1 font-semibold ">
        {text}
    </div>
}