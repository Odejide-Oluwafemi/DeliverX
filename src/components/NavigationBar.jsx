"use client";
import { useState } from "react";
import { Button, Container, Nav, Navbar } from "react-bootstrap";
import { ProfileModal } from "@/components";
import { useSupplyChain } from "../context/SupplyChainContext";

const NavigationBar = () => {
  const [profileModal, setProfileModal] = useState(false);
  const { account, connectWallet, disconnectWallet} = useSupplyChain();

  const handleWalletButtonClick = () => {
    // alert(wallet != null ? "Connected!" : "Connect Wallet");
    wallet != null ? setProfileModal(true) : connectWallet();
  };

  return (
    <Navbar collapseOnSelect expand="lg" bg="light" variant="light">
      {account != null && (
        <ProfileModal
          startModal={profileModal}
          setStartModal={setProfileModal}
          disconnectWallet={disconnectWallet}
        />
      )}
      <Container>
        <Navbar.Brand href="#home">DeliverX</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="mr-auto">
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/about">About</Nav.Link>
          </Nav>

          <Nav>
            {account == null ? (
              <Button variant="dark" onClick={connectWallet}>
                Connect Wallet
              </Button>
            ) : (
              <Button variant="dark" onClick={() => setProfileModal(true)}>
                {account.slice(0, 6) + "..." + account.slice(-4)}
              </Button>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
