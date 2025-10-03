"use client";

import { useState, useEffect } from "react";
import { Container, Row, Col, Button, Table, Spinner } from "react-bootstrap";

import { useSupplyChain } from "@/context/SupplyChainContext";
import { ethers } from "ethers";

const ShipmentList = ({ setStartModal }) => {
  const { contract, getUserShipmentCount } = useSupplyChain();

  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchShipments = async () => {
    if (!contract) return;

    setLoading(true);
    try {
      const total = Number(await contract.shipmentCounter());
      const data = [];

      for (let i = 0; i < total; i++) {
        const shipment = await contract.shipments(i);
        data.push({
          id: i,
          sender: shipment.seller,
          receiver: shipment.receiver,
          paid: shipment.status == 2,
          pickupDate: shipment.pickupDate,
          deliveryDate: shipment.deliveryDate,
          distance: shipment.distance,
          price: ethers.formatEther(shipment.price),
          status: ["Created", "PickedUp", "Delivered"][shipment.status],
        });
      }

      setShipments(data);
    } catch (error) {
      console.error("Error loading shipment data!" + error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchShipments();
  }, [contract]);

  const shortenAddress = (address) =>
    address.slice(0, 6) + "..." + address.slice(-4);

  return (
    <Container className="py-4">
      <Row className="align-items-center">
        <Col md={6}>
          <h3 className="text-dark">DeliverX</h3>
          <p className="text-muted">
            Blockchain solution for supply chain logistics
          </p>
        </Col>

        <Col md={6} className="d-flex justify-content-end mt-3 mt-md-0">
          <Button
            variant="dark"
            onClick={() => {
              setStartModal(true);
            }}
          >
            Add Tracking
          </Button>
        </Col>
      </Row>

      <div className="mt-4">
        {loading ? (
          <Spinner animation="border" />
        ) : (
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>S/N</th>
                <th>Sender</th>
                <th>Receiver</th>
                <th>Pickup Date</th>
                <th>Distance</th>
                <th>Price</th>
                <th>Delivery Date</th>
                <th>Paid</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {shipments.length === 0 && loading === false ? (
                <tr>
                  <td colSpan={9}>No Shipment Found!</td>
                </tr>
              ) : (
                shipments.map((shipment, index) => (
                  <tr key={index}>
                    <td>{shipment.id}</td>
                    <td>{shortenAddress(shipment.sender)}</td>
                    <td>{shortenAddress(shipment.receiver)}</td>
                    <td>{shipment.pickupDate}</td>
                    <td>{shipment.distance} KM</td>
                    <td>{shipment.price} ETH</td>
                    <td>
                      {shipment.status === "Delivered"
                        ? shipment.deliveryDate
                        : "Not Available"}
                    </td>
                    <td>{shipment.status === "Delivered" ? "✅" : "❌"}</td>
                    <td>{shipment.status}</td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        )}
      </div>
    </Container>
  );
};

export default ShipmentList;
