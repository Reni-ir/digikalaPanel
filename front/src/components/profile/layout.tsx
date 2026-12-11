import type { ReactNode } from "react"
import { Sidebar } from "./sidebar"

export const Layout = ({children}:{children: ReactNode}) => {
    return (
        <div className="w-full  max-w-285 mx-auto h-dvh flex items-start justify-between p-8 gap-4">
            <div className="w-1/2 md:w-1/3 lg:w-1/4  h-full  ">
            <Sidebar /> 
            </div> 
            <div className="flex-1 h-full">
                {children}
            </div>


        </div>

    )
}