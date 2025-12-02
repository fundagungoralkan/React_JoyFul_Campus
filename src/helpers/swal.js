
//Sweetalert kullanimi icin -bir websitesinden kodlari aldik .
// asagida da 2 tane fonksiyon yazdik-bu websitesinden kodlar alip duzenledik .

import Swal from "sweetalert2";

export const swalAlert = (title, icon = "info", text = "") => {
    // icon: info, error, success, warning, question . bu cesitleri vardir . ihtiyacimiza gore kullaniriz .
  Swal.fire({
    title,
    text,
    icon,
  });
};

export const swalConfirm = (
  title,
  icon = "question",
  text = "",
  confirmButtonText = "Yes"
) => {
  return Swal.fire({
    title,
    text,
    icon,
    showCancelButton: true,
    confirmButtonText,
  });
};
