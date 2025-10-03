"use client";

import { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { useSupplyChain } from "@/context/SupplyChainContext";

const StartShipment = ({ startModal, setStartModal }) => {
  const { contract } = useSupplyChain();
  const [shipmentDetails, setShipmentDetails] = useState({
    index: ""
  });

  const handleStartShipment = async() => {
    if (!contract) return alert("Connect Wallet!");
    if (shipmentDetails.index <= 0) return alert("Invalid ID!");

    try
    {
      const tx = await contract.pickupDelivery(shipmentDetails.index);
      await tx.wait();
      window.location.reload();

      alert(`Shipment ${shipmentDetails.index} Picked Up!`);
    }
    catch(error)
    {
      console.error(error);
      alert("Failed to Pickup Parcel " + shipmentDetails.index);
    }
  }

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
          Start Shipment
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
          <Form onSubmit={(e) => {e.preventDefault();}}>
            <Form.Group className="mb-3">
              <Form.Control type="number" placeholder="Shipment ID" value={shipmentDetails.index}
                onChange={(e) => setShipmentDetails({...shipmentDetails, index: e.target.value})}
              />
            </Form.Group>

            <Button variant="primary" className="w-100 mt-3" onClick={handleStartShipment}>
              Start Shipment
            </Button>
          </Form>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default StartShipment;
