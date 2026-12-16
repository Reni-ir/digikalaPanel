import { useQuery } from "@tanstack/react-query"
import { orderSummery } from "../api/orders.api"

export const useOrder =()=> {

const summery = useQuery({
    queryKey : ['order' , 'summery'] ,
    queryFn : orderSummery ,
    staleTime : Infinity 

})

return {summery}
}