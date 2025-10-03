"use client";

import { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { useSupplyChain } from "@/context/SupplyChainContext";

const CompleteShipment = ({ startModal, setStartModal }) => {
  const [shipmentDetail, setShipmentDetail] = useState({index: ""});
  const { contract } = useSupplyChain();

  const handleCompleteShipment = async() => {
    if (!contract)  return alert("Connect your wallet");

    const today = new Date();
    const formattedDate = today.toISOString().split("T")[0];

    try
    {
      const tx = await contract.confirmDelivery(shipmentDetail.index, formattedDate);
      await tx.wait();
      window.location.reload();
      alert(`Shipmemnt with ID ${shipmentDetail.index} has been delivered and payment sent!`);
    }
    catch(error)
    {
      console.error(error);
      alert("Failed to confirm delivery");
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
          Complete Shipment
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
        <div className="">
          <Form onSubmit={(e) => {e.preventDefault();}}>
            <Form.Group className="mb-3">
              <Form.Control type="number" placeholder="Shipment ID" value={shipmentDetail.index}
                onChange={(e) => setShipmentDetail({...shipmentDetail, index: e.target.value})}
              />
            </Form.Group>

            <Button variant="primary" className="w-100 mt-3"
              onClick={handleCompleteShipment}
            >
              Complete Shipment
            </Button>
          </Form>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default CompleteShipment;
