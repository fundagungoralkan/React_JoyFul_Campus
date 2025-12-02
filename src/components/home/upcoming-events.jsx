import React from "react";
import events from "../../helpers/data/events.json";
import { Container } from "react-bootstrap";
import { FaChevronCircleLeft, FaChevronCircleRight } from "react-icons/fa";
import "./upcoming-events.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import EventCard from "../events/event-card";

// Event tarihleri ile mevcut sistem tarihini karşılaştırıp, gelecek tarihli event leri filtreliyoruz
const upcomingEvents = events.filter(
  (item) => new Date(item.date) > new Date()    // events icindeki tarih suanki-current tarihten buyuk ise ' dedik. cunku upcomin-gelecekteki tarihler bizim icin onemlidir.isimize yarayan o'dur.
);

const UpcomingEvents = () => {
  return (
    <div className="upcoming-events">
      <Container>
        <h2>
          <div className="prev">
            <FaChevronCircleLeft />
          </div>
          <div>Upcoming Events</div>
          <div className="next">
            <FaChevronCircleRight />
          </div>
        </h2>

        <Swiper                      // Swiper kutuphanesini kullandik .
          slidesPerView={1}         // 576px'den kucukler icin bu calisir . enkucuk ekranda 1 tane slayt gozuksun dedik-default bu sekilde oluyor galiba -ama emin degilim 
          spaceBetween={50}        // slaytlar arasinda 50px olsun  
          modules={[Navigation]}   // hangi modulu kullanacak ise buraya yazmaliyiz yani
          navigation={{
            nextEl: ".next",
            prevEl: ".prev",
          }}
          breakpoints={{
            576: {        // small ekran icin - 576 px ustundekiler icin bu kodlar calisir.
              slidesPerView: 2,   // small ekranda 2 tane slayt gozuksun istedik.
            },
            992: {       // medium ekran icin - 992 px ustundekiler icin bu kodlar calisir.
              slidesPerView: 3,    // medium ekranda 3 tane slayt gozuksun istedik.
            },
            1400: {     // large ekran icin - 1400 px ustundekiler icin bu kodlar calisir.
              slidesPerView: 4,   // large ekranda 4 tane slayt gozuksun istedik.
            },
          }}
        >
          {upcomingEvents.map((item) => (
            <SwiperSlide key={item.id}>
              <EventCard {...item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </div>
  );
};

export default UpcomingEvents;
