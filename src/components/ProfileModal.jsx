"use client";

import { useState, useEffect } from "react";
import { Button, Modal } from "react-bootstrap";
import { useSupplyChain } from "../context/SupplyChainContext";

const ProfileModal = ({startModal, setStartModal, disconnectWallet}) => {
  const { account, getBalance, getUserShipmentCount} = useSupplyChain();

  const [ balance, setBalance ] = useState("0");
  const [ shipmentCount, setShipmentCount] = useState(0);

  useEffect(() => {
    fetchData();
  }, [account]);

  const fetchData = async() => {
    if (account)
    {
      const userBalance = await getBalance();
      const userShipmentCount = await getUserShipmentCount();

      setBalance(userBalance);
      setShipmentCount(userShipmentCount);
    }
  }
  return(
    <Modal
      show={startModal}
      onHide={() => setStartModal(false)}
      backdrop="static"
    >
      <Modal.Header>
        <Modal.Title>Hello! User <p className="d-inline text-muted">{account.slice(0, 6) + "..." + account.slice(-4)}</p></Modal.Title>
        <Button className="bg-transparent border-0 border-none text-dark fw-bolder" onClick={() => setStartModal(false)}>
          x
        </Button>
      </Modal.Header>

      <Modal.Body>
        
        <div className="w-100 d-flex gap-3 mt-3 justify-content-around mb-3">
          <Button variant="outline-dark">Balance: {Number(balance).toFixed(2)} ETH</Button>
          <Button variant="outline-dark">Total Shipment(s): {shipmentCount}</Button>
        </div>

        <Button variant="primary" className="btn-danger w-100"
          onClick={disconnectWallet}
        >Disconnect Wallet</Button>
      </Modal.Body>
    </Modal> 
  );
}

export default ProfileModal;