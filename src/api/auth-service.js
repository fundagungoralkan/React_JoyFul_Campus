// Login isleminde kullanmak icn olusturduk. login-form.jsx kismi icin de yani 


import axios from "axios"
import { config } from "../helpers/config"
import { getAuthHeader } from "../helpers/auth-header";

const API_URL = config.api.baseUrl;           // config'den gelen base URL  => https://mycampusmates.com/app  ,  config.js'den bakabilirsin 
                                           
  //  biz bu URL 'e  auth/login ekledik aslinda. 14.satirda
 // Swagger dokumentasyonunda auth-Controller kismindaki POST icin    /auth/login  yaziyordu. bunu kullanmak icin boyle yazdik . 14.satirda 

export const login = async (payload) => {
    const resp = await axios.post(`${API_URL}/auth/login`, payload);   // swagger dokumantasoyununa baktik.POST olarak gozukuyordu.( auth-Controller)
    const data = resp.data;
    return data;
}

export const getMe = async () => {
    const resp = await axios.get(`${API_URL}/user/me`, {
        headers: getAuthHeader()
    });
    const data = resp.data;
    return data;
}