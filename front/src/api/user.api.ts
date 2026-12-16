import { BASE_URL } from "./client";
import axios from "axios";

const USER_URL = `${BASE_URL}/api/user/usercontroller.php?action=`;

export const getProfile = async() => {
    const res = await axios.get(`${USER_URL}getprofile` ,
        { withCredentials : true }
    );
    return res.data;
}