// NOT= Login islemlerinde kullanici bilgilerini guvenli bir sekilde korumak icin 
// encryptStorage kuklanilir. Br nevi Veri-Sifreleme islemidir.
//Asagidaki kodlari www.npmjs.com 'daki EncryptStorage'  kismindan alip duzenledik .

import { EncryptStorage } from 'encrypt-storage';

const key = process.env.REACT_APP_STORAGE_ENCRYPTION_KEY;  //.env.local'deki 'key'i aldik .

const encryptStorage = new EncryptStorage(key);  // sifreleme islemini yapmasi icin 'key' verdik.

export const setLocalStorage = (key, value) =>{        // encryt-storage'e gonderdigimiz key ve value alip sifrelenmis storage'e yerlestiriyor
    encryptStorage.setItem(key, value);
}

export const getLocalStorage = (key) =>{            //  istedgimiz key'i parametre olarak verip storage'den sifrelenmis sekildeki key'i bize veriyor
    return encryptStorage.getItem(key);
}

export const removeLocalStorage = (key) =>{      // istedigimiz key'i local-storage'dan silmek istedigimizde
    encryptStorage.removeItem(key);
}



