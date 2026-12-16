import { useQuery } from "@tanstack/react-query"
import { getProfile } from "../api/user.api"

export const useUser = () => {
    const profile  = useQuery({
        queryKey : ['user' , 'profile'] ,
        queryFn : getProfile ,
        staleTime : Infinity ,
        gcTime : Infinity , 
    })

    return {profile}
}