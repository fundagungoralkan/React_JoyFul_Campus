// Login islemleri icin olusturulmustur .

import { createSlice } from "@reduxjs/toolkit"
import { getMenuItems } from "../../helpers/user-menu";

const initialState = {
    user: null,         // kullanicinin login olmadigini farzederek ilk deger olarak null verdik .
    isUserLogin: false,  // kullanicinin login olup-olmadigini kontrol etmek icin false ddik .
    userMenu: []
}


const authSlice = createSlice({
    name: "auth",                   // action olusturmak icin name'e ihtiyac var o yuzden yazdik .
    initialState,
    reducers:{            // 2 tane reducer vardir: login ve logout  . asagiya yazdik 
        login: (state, action) => {         // islem basarili oldugunda user'in bilgilerini action'a gonderecegiz . 
            state.user = action.payload;
            state.isUserLogin = true;
            state.userMenu = getMenuItems(action.payload.role)
        },
        logout: (state) => {
            state.user = null;
            state.isUserLogin = false;
            state.userMenu = [];
        }
    }
})

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;

