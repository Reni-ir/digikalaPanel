import axios from "axios";
import { BASE_URL } from "./client"

export const CheckPhoneNumber = async(number : string) => {
const res = await axios.post(`${BASE_URL}/api/auth/check-phone.php` , {number} );
return res.data;
}

export const authenticate =async(number : string , pass: string) => {
const res = await axios.post(
  `${BASE_URL}/api/auth/Authecticate.php`,
  { number, pass },
  { withCredentials: true },
);
return res.data;
}