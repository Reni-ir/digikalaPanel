import axios, { AxiosError } from "axios";
import { BASE_URL } from "./client"

const AUTH_URL = `${BASE_URL}/api/auth/Authenticate.php?action=`;


export const CheckPhoneNumber = async(number : string) => {
const res = await axios.post(`${AUTH_URL}getphone` , {number} );
return res.data;
}

export const Login =async(number : string , pass: string) => {
const res = await axios.post(
  `${AUTH_URL}login`,
  { number, pass },
  { withCredentials: true },
);
return res.data;
}

export const checkAuthStatus = async() => {


  const res = await axios.get(`${AUTH_URL}checkauth`, {
    withCredentials: true,
  });
return res.data;


}