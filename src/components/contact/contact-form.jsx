import { useFormik } from "formik";
import React, { useState } from "react";
import { Button, Col, Form, InputGroup, Row } from "react-bootstrap";
import { AiOutlineUser, AiOutlineMail } from "react-icons/ai";
import { BiMessage, BiTag, BiSend } from "react-icons/bi";
import * as Yup from "yup";
import ButtonSpinner from "../common/button-spinner";
import { createMessage } from "../../api/contact-service";
import { swalAlert } from "../../helpers/swal";
import "./contact-form.scss";



//   NOT = Formik form yönetimi sağlarken, Yup ise form doğrulama işlevselliği sağlar.
//  Formik, React uygulamalarında form yönetimini kolaylaştıran bir kütüphanedir.
//  Form oluşturma, form durumu yönetimi, değerlerin takibi ve form gönderme gibi birçok işlemi basitleştirir.

//  Yup, JavaScript nesnelerini doğrulamak için kullanılan bir şema tabanlı doğrulama kütüphanesidir. 
//  Özellikle form değerlerini doğrulamak için sıkça kullanılır.

const ContactForm = () => {
  const [loading, setLoading] = useState(false);      // butona basinca bu useSta'e ihtiyacimiz oluyor.butona basinca false -> true olacaktir  ve backEnd'e baglanicaktir.

  const initialValues = {
    name: "",
    email: "",
    subject: "",
    message: "",
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Required"),
    email: Yup.string().email("Invalid email address").required("Required"),
    subject: Yup.string().required("Required").min(4, "At least 4 charactes").max(50, "Max 50 characters"),
    message: Yup.string().required("Required").min(4, "At least 4 charactes").max(50, "Max 50 characters"),
  });

  const onSubmit = async (values) => {   // NOT = PROGRAM akisi-bir kisinin web-sayfasindaki hareketi eger OnSubmit'e gelmisse ,yukaridaki Validation islemlerimizden gecmistir-sorunsuz sekilde yni .
    setLoading(true);
                                        // try-catch yapisi ile BackEnd'e baglanilir .
    try {
        await createMessage(values);  // creatMessage async oldgu icin await kullandik.
        formik.resetForm();  // form kismini doldurup gonderdikten sonra FORM kismi tekrardan temizlensin-bos dursun diye
        swalAlert("Your message has been sent","success")
        
    } catch (err) {
        const errMsg = Object.values(err.response.data.validations)[0];
        swalAlert(errMsg,"error");
    }
    finally{
        setLoading(false);
    }

  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });

  return (
    <Form noValidate onSubmit={formik.handleSubmit} className="contact-form">
      <h2>Send Me Message</h2>

      <Row>
        <Col md={6}>
          <InputGroup className="mb-3">
            <InputGroup.Text id="name">
              <AiOutlineUser />
            </InputGroup.Text>
            <Form.Control
              placeholder="Your name"
              aria-label="Your name"
              aria-describedby="name"
              {...formik.getFieldProps("name")}
              isInvalid={formik.touched.name && formik.errors.name}
            />
            <Form.Control.Feedback type="invalid">
              {formik.errors.name}
            </Form.Control.Feedback>
          </InputGroup>
        </Col>

        <Col md={6}>
          <InputGroup className="mb-3">
            <InputGroup.Text id="email">
              <AiOutlineMail />
            </InputGroup.Text>
            <Form.Control
              placeholder="Your email"
              aria-label="Your email"
              aria-describedby="email"
              {...formik.getFieldProps("email")}
              isInvalid={formik.touched.email && formik.errors.email}
            />
            <Form.Control.Feedback type="invalid">
              {formik.errors.email}
            </Form.Control.Feedback>
          </InputGroup>
        </Col>

        <Col xs={12}>
          <InputGroup className="mb-3">
            <InputGroup.Text id="subject">
              <BiTag />
            </InputGroup.Text>
            <Form.Control
              placeholder="Your subject"
              aria-label="Your subject"
              aria-describedby="subject"
              {...formik.getFieldProps("subject")}
              isInvalid={formik.touched.subject && formik.errors.subject}
            />
            <Form.Control.Feedback type="invalid">
              {formik.errors.subject}
            </Form.Control.Feedback>
          </InputGroup>
        </Col>

        <Col xs={12}>
          <InputGroup className="mb-3">
            <InputGroup.Text id="message">
              <BiMessage />
            </InputGroup.Text>
            <Form.Control
              as="textarea"   // mesaj kutusunun genisligini arttirdik.istedikleri kadar mesaj yazabilsiner diye.
              placeholder="Your message"
              aria-label="Your message"
              aria-describedby="message"
              {...formik.getFieldProps("message")}
              isInvalid={formik.touched.message && formik.errors.message}
            />
            <Form.Control.Feedback type="invalid">
              {formik.errors.message}
            </Form.Control.Feedback>
          </InputGroup>
        </Col>
      </Row>

 <Button type="submit"  disabled={!(formik.dirty && formik.isValid) || loading} >   {/*eger yumik'lerde( yazi girilcek alanlarda) herhsngi bir kirlilik-sorun ve gecersizlik varsa VEYA  loading islemi de gozukuyorsa  DISABLED-ENGEL durumu vardir ,demek istedik . */}
        {loading && <ButtonSpinner />} Send <BiSend />          {/* loading ;true; oldugunda ButtonSpinner'i devreye aldik .  */}
      </Button>
    </Form>
  );
};

export default ContactForm;


//       141-142-143.KODLARIN ACIKLAMASI :

//    type="submit": Bu butonun bir form içinde submit butonu olarak kullanılacağını belirtir. Formik veya başka bir form yönetim kütüphanesiyle birleştirildiğinde, bu buton formun gönderilmesini tetikleyecektir.

//   disabled={!(formik.dirty && formik.isValid) || loading}: Bu özellik, butonun etkin veya devre dışı bırakılmasını kontrol eder. İki durumda buton devre dışı bırakılır:

//     !(formik.dirty && formik.isValid): Formda değişiklik yapılmamışsa veya form geçerli değilse.
//     loading: Bir asenkron işlem (örneğin, form gönderimi) devam ediyorsa.
//     {loading && <ButtonSpinner />}: Eğer loading durumu true ise, <ButtonSpinner /> bileşeni gösterilir. Bu genellikle bir yükleme animasyonu veya gösterge olabilir.

//     Send <BiSend />: Butonun metni, "Send" ifadesini ve yanında bir ikonu içerir. <BiSend /> muhtemelen bir ikon bileşenini temsil eder (örneğin, react-icons kütüphanesinden alınmış bir ikon). 

//////
// formik.isValid: Formik'in bu özelliği, formun tanımlanmış doğrulama kurallarına göre şu anda geçerli olup olmadığını gösterir. 
// formik.isValid false ise formda doğrulama hataları olduğu ve gönderilmemesi gerektiği anlamına gelir.


// formik.dirty: Formik'in bu özelliği, formun ilk yüklenmesinden bu yana
//  herhangi bir form alanının değiştirilip değiştirilmediğini gösterir. formik.dirty false ise bu, 
// herhangi bir değişiklik yapılmadığı ve formun hala bozulmamış durumda olduğu anlamına gelir.