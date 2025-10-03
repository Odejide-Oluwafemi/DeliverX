"use client";

import { useState } from "react";
import { ethers } from "ethers";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { useSupplyChain } from "@/context/SupplyChainContext";

const CreateShipment = ({ startModal, setStartModal }) => {
  const { contract } = useSupplyChain();

  const [shipmentDetails, setShipmentDetails] = useState({
    receiver: "",
    pickupDate: "",
    distance: "",
    price: "",
  });

  const handleShipmentCreation = async () => {
    if (!contract) return alert("Connect your wallet!");

    try {
      const txn = await contract.createDelivery(
        shipmentDetails.receiver,
        shipmentDetails.pickupDate,
        shipmentDetails.distance,
        {
          value: ethers.parseEther(shipmentDetails.price),
        }
      );

      await txn.wait();

      alert("Shipment Created Successfully!");
      setShipmentDetails({
        receiver: "",
        pickupDate: "",
        distance: "",
        price: "",
      });

      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Failed to create Shipment!");
    }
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
          Create Shipment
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
          <h4>Track Product, Create Shipment</h4>
          <p className="text-muted">
            Digitalized and Decentralized supply chain management system
          </p>

          <Form
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Receiver"
                value={shipmentDetails.receiver}
                onChange={(e) =>
                  setShipmentDetails({
                    ...shipmentDetails,
                    receiver: e.target.value,
                  })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="date"
                value={shipmentDetails.pickupDate}
                onChange={(e) =>
                  setShipmentDetails({
                    ...shipmentDetails,
                    pickupDate: e.target.value,
                  })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Distance"
                value={shipmentDetails.distance}
                onChange={(e) =>
                  setShipmentDetails({
                    ...shipmentDetails,
                    distance: e.target.value,
                  })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="number"
                placeholder="Price"
                value={shipmentDetails.price}
                onChange={(e) =>
                  setShipmentDetails({
                    ...shipmentDetails,
                    price: e.target.value,
                  })
                }
              />
            </Form.Group>

            <Button
              variant="primary"
              className="w-100 mt-3"
              onClick={handleShipmentCreation}
            >
              Create Shipment
            </Button>
          </Form>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default CreateShipment;
