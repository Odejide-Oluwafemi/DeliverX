// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

// Ganache Deployed Address: 0xbA28F39D5bC4f61b9Ab9F5F808B341a0b46F043a

contract SupplyChain {
    enum Status {
        Created,
        PickedUp,
        Delivered
    }

    struct Shipment {
        address payable seller;
        address payable logisticsProvider;
        address receiver;
        uint256 price;
        string deliveryDate;
        string pickupDate;
        string distance;
        Status status;
    }

    event ShipmentCreated(
        uint256 indexed shipmentId,
        address indexed seller,
        uint256 price
    );

    event ShipmentPickedUp(
        uint256 indexed shipmentId,
        address indexed logisticsProvider
    );

    event ShipmentDelivered(
        uint256 indexed shipmentId,
        address indexed receiver,
        string date
    );

    uint256 public shipmentCounter;
    mapping(uint256 => Shipment) public shipments;

    function createDelivery(
        address receiver,
        string memory pickupDate,
        string memory distance
    ) public payable {
        require(msg.value > 0, "Amount must be grester than 0!");

        Shipment memory shipment = Shipment({
            seller: payable(msg.sender),
            logisticsProvider: payable(address(0)),
            receiver: receiver,
            price: msg.value,
            deliveryDate: "",
            pickupDate: pickupDate,
            distance: distance,
            status: Status.Created
        });

        shipmentCounter++;
        shipments[shipmentCounter] = shipment;

        emit ShipmentCreated(shipmentCounter, msg.sender, msg.value);
    }

    function pickupDelivery(uint shipmentId) public {
        Shipment storage shipment = shipments[shipmentId];

        require(
            shipment.status == Status.Created,
            "Shipment has eiher been Picked up or Delivered already!"
        );
        require(shipment.seller != address(0), "Shipment does not exist");

        shipment.logisticsProvider = payable(msg.sender);
        shipment.status = Status.PickedUp;

        emit ShipmentPickedUp(shipmentId, msg.sender);
    }

    function confirmDelivery(
        uint256 shipmentId,
        string memory deliveryDate
    ) public payable {
        Shipment storage shipment = shipments[shipmentId];

        require(
            shipment.status == Status.PickedUp,
            "Your delivery has not been picked up yet!"
        );
        require(
            msg.sender == shipment.receiver,
            "Only the receiver of this shipment can confirm its delivery!"
        );

        shipment.deliveryDate = deliveryDate;
        shipment.status = Status.Delivered;

        (bool success, ) = shipment.logisticsProvider.call{
            value: shipment.price
        }("");
        require(success, "Payment Failed!");

        emit ShipmentDelivered(shipmentId, msg.sender, deliveryDate);
    }
}
