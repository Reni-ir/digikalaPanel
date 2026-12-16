import axios from "axios"
import { BASE_URL } from "./client"

const ORDER_URL =`${BASE_URL}api/orders/ordercontroller.php?action=`;
export const orderSummery = async() => {
    const res = await axios.get(`${ORDER_URL}ordersummery` , {withCredentials : true});
    return res.data;
}