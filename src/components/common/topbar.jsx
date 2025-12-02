import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import { config } from "../../helpers/config";
import "./topbar.scss";
import UserMenu from "./user-menu"; 

const Topbar = () => {
  return (
    <div className="topbar">
      <Container>
        <Row className="align-items-center">
          <Col md={9} className="d-none d-md-block">  { /* d-none= kucuk ekranlarda gozukmezsin demektir. d-md-block= boyut md oldgunda gozuksun.md oncesinde yoktur */}
            {config.project.slogan} { /* helpers>data>config.jsx 'ten aldik*/}
            
          </Col>
          <Col md={3} className="text-center text-md-end">  { /* text-center=kucuk ekranlarda ortada ol.  text-md-end=Buyuk ekrana gecince,md olunca-md'den itibaren  en saga(end) gec .   */}
            <UserMenu/>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Topbar;
