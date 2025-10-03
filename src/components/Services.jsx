"use client";

import { Container, Row, Col, Card, Button } from "react-bootstrap";

const Services = ({setStartShipmentModal, setCompleteShipmentModal, setShipmentDetailModal}) => {
  return(
    <Container className="py-5 px-10">
      <Row>
        <Col xs={12} sm={6} md={4}>
          <Card className="shadow text-center p-3">
            <Card.Body>
              <Button variant="primary" className="w-100" onClick={() => setCompleteShipmentModal(true)}>Complete Shipment</Button>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} sm={6} md={4}>
          <Card className="shadow text-center p-3">
            <Card.Body>
              <Button variant="primary" className="w-100" onClick={() => setShipmentDetailModal(true)}>Shipment Details</Button>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} sm={6} md={4}>
          <Card className="shadow text-center p-3">
            <Card.Body>
              <Button variant="primary" className="w-100" onClick={() => {setStartShipmentModal(true);}}>Start Shipment</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Services;