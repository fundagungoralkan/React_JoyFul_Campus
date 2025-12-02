import React from 'react'
import { Carousel, Image } from 'react-bootstrap';
import slides from "../../helpers/data/slider.json"; // helpers>data>slider.json import etmemiz gerekiyor !
import "./slider.scss";

const Slider = () => { // Bootstrap'tan aldik bu kodlari.'Carosel' aramasi yaparak.degisiklik yaptik da bu kodlarda.
  return (
    <Carousel fade className="slider">
      {slides.map( slide=> <Carousel.Item key={slide.id}>
        <Image src={`/images/slider/${slide.image}`} alt={slide.title} className="d-block w-100"/>  
        <Carousel.Caption>
          <h3>{slide.title}</h3>             {  /* json'dan aldik bu bilgiyi */ }
          <p>{slide.desc}</p>               { /* json'dan aldik bu bilgiyi */  }
        </Carousel.Caption>
      </Carousel.Item> )}
    </Carousel>
  )
}

export default Slider