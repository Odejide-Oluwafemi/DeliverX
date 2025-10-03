"use client";

import { useEffect, useState } from "react";
import { Modal, Button, Form, Spinner } from "react-bootstrap";
import { useSupplyChain } from "@/context/SupplyChainContext";
import { ethers

 } from "ethers";
const ShipmentDetailModal = ({ startModal, setStartModal }) => {
  const [shipmentID, setShipmentID] = useState("");
  const [shipment, setShipment] = useState(null);
  const [loading, setLoading] = useState(false);
  const { contract } = useSupplyChain();

  const handleGetShipmentDetails = async() => {
    if(!contract || !shipmentID) {alert("Something went wrong!"); return;}
    if (shipmentID <= 0) return alert("Invalid ID!");

    setLoading(true);
    setShipment(null);

    try
    {
      const shipment = await contract.shipments(shipmentID);

      const formattedShipment = {
        seller: shipment.seller,
        receiver: shipment.receiver,
        pickupDate: shipment.pickupDate,
        deliveryTime: shipment.deliveryDate !== null ? shipment.deliveryDate : "Not Available",
        distance: shipment.distance,
        price: ethers.formatEther(shipment.price),
        status:  ["Created", "PickedUp", "Delivered"][shipment.status],
        paid: shipment.status == 2,
      };

      setShipment(formattedShipment);
    }
    catch(error)
    {
      console.error(error);
      alert("Failed to get shipment details");
    }
    finally
    {
      setLoading(false);
    }

    setShipmentID("");
  };

  return (
    <Modal
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
      backdrop="static"
      show={startModal}
      onHide={() => {
        setStartModal(false);
      }}
    >
      <Modal.Header>
        <Modal.Title id="contained-modal-title-vcenter">
          Shipment Details
        </Modal.Title>

        <Button
          onClick={() => {
            setStartModal(false);
          }}
          className="bg-transparent border-0 border-none text-dark fw-bolder"
        >
          X
        </Button>
      </Modal.Header>
      <Modal.Body>
        <div className="text-center">
          <h4>Product Tracking Details</h4>
          <Form
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <Form.Group className="mb-3">
              <Form.Control
                className="mb-3"
                type="number"
                placeholder="Product ID"
                // value={shipmentID}
                onChange={(e) => {
                  setShipmentID(e.target.value);
                }}
              ></Form.Control>

              <Button
                variant="primary"
                className="w-100"
                onClick={() => handleGetShipmentDetails(shipmentID)}
              >
                Get Shipment Details
              </Button>
            </Form.Group>
          </Form>
        </div>

        {loading && <Spinner animation="border"/>}

        {shipment != null && (
          <div className="mt-2">
            <hr />

            <p className="mb-3"><strong>Sender:</strong>{shipment.seller.slice(0, 6) + "..." + shipment.seller.slice(-4)}</p>
            <p className="mb-3"><strong>Receiver:</strong> {shipment.receiver.slice(0, 6) + "..." + shipment.receiver.slice(-4)}</p>
            <p className="mb-3"><strong>Pickup Date:</strong> {shipment.pickupDate}</p>
            <p className="mb-3"><strong>Delivery Date:</strong> {shipment.deliveryDate}</p>
            <p className="mb-3"><strong>Distance:</strong> {shipment.distance}</p>
            <p className="mb-3"><strong>Price:</strong> {Number(shipment.price)} ETH</p>
            <p className="mb-3"><strong>Status:</strong> {shipment.status}</p>
            <p className="mb-3"><strong>Paid:</strong> {shipment.paid ?  "✅" : "❌"}</p>
            
          </div>
        )}
      </Modal.Body>
    </Modal>
  );
};

export default ShipmentDetailModal;
