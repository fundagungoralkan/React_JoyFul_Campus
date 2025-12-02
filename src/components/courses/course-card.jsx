import React from "react";
import { Card } from "react-bootstrap";
import {FiUser, FiTrendingUp, FiMessageCircle} from "react-icons/fi" ; // react-icons/fi kütüphanesinden FiUser, FiTrendingUp ve FiMessageCircle ikonlarını içeri aktarıyoruz.
import "./course-card.scss";   // // Stil dosyasını içeri aktarıyoruz.

const CourseCard = ({image, title, user, rating, comment}) => {
  return (
    <Card className="course-card">
      <Card.Body>
        <div className="image">                  {/* Kurs resmini gösteren bir bölüm. */}
            <Card.Img src={`/images/courses/${image}`} />         {/* Resmi, belirtilen dizin ve isimle gösteriyoruz. */}   
        </div>
        
        <Card.Title>{title}</Card.Title>         {/* Kurs başlığını gösteren bir bölüm. */}
        <Card.Subtitle>               {/* Kullanıcı, puan ve yorum bilgilerini gösteren bir alt başlık. */}
          <div>
            <FiUser /> {user}         {/* Kullanıcı sayısını gösteren ikon ve değer. */}
          </div>
          <div>
            <FiTrendingUp /> {rating}       {/* Trending up ikonu ve puan değeri. */}
          </div>
          <div>
            <FiMessageCircle /> {comment}       {/* MessageCircle ikonu ve yorum sayısı. */}
          </div>
        </Card.Subtitle>
      </Card.Body>
    </Card>
  );
};

export default CourseCard;
