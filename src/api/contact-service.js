import axios from "axios"
import { config } from "../helpers/config"
import { getAuthHeader } from "../helpers/auth-header";

const API_URL = config.api.baseUrl;   // helpers>data>config.js 'den 'baseUrl'i aldik .

export const getMessagesByPage = async (page=0, size=2, sort="date", type="desc") => {
    const resp = await axios.get(`${API_URL}/contactMessages/getAll?page=${page}&size=${size}&sort=${sort}&type=${type}`, {
        headers: getAuthHeader()
    });
    const data = resp.data;
    return data;
}


// Asagidaki fonsiyon BackEnd'e bagalanicak.axios ile istekte bulunacaktir.ordan bir cevap gelicek olumlu vrya olumsuz olarak .
//bu cevabi da bize geri vericektir .Swagger dökumantasyonuna bak.orada 'Contact-controller' kismindaki "save" kismini yaptik.POST kismi yani. 
export const createMessage = async (payload) => {
    const resp = await axios.post(`${API_URL}/contactMessages/save`, payload); // yazdigimiz URL 'i payload objesine gonder dedik.     //backend'e baglanilcak URL 'i tam anlamiyla yazdik .
    const data = resp.data;     // sonuc-cevap  
    return data;
}