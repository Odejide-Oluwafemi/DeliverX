"use client";

import {
  Footer,
  NavigationBar,
  Services,
  ShipmentList,
  StartShipment,
  CreateShipment,
  CompleteShipment,
  ShipmentDetailModal,
} from "@/components";
import { useState } from "react";
import { SupplyChainProvider } from "../context/SupplyChainContext";

const Home = () => {
  const [startShipmentModal, setStartShipmentModal] = useState(false);
  const [createShipmentModal, setCreateShipmentModal] = useState(false);
  const [completeShipmentModal, setCompleteShipmentModal] = useState(false);
  const [shipmentDetailModal, setShipmentDetailModal] = useState(false);

  return (
    <>
      <SupplyChainProvider>
        <NavigationBar />

        <Services
          setStartShipmentModal={setStartShipmentModal}
          setCompleteShipmentModal={setCompleteShipmentModal}
          setShipmentDetailModal={setShipmentDetailModal}
        />

        <StartShipment
          startModal={startShipmentModal}
          setStartModal={setStartShipmentModal}
          startShipment
        />

        <CreateShipment
          startModal={createShipmentModal}
          setStartModal={setCreateShipmentModal}
          createShipment
        />

        <CompleteShipment
          startModal={completeShipmentModal}
          setStartModal={setCompleteShipmentModal}
        />

        <ShipmentDetailModal
          startModal={shipmentDetailModal}
          setStartModal={setShipmentDetailModal}
        />

        <ShipmentList setStartModal={setCreateShipmentModal} />

        <Footer />
      </SupplyChainProvider>
    </>
  );
};

export default Home;
