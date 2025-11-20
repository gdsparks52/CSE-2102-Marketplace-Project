import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Itemcard from "../components/Itemcard";
import "./Store.css"; 

const Store: React.FC = () => {
  // Mock data for items in the store, now including IDs and numeric price
  // NOTE: Items 101 and 102 are marked as being owned by Seller ID 2 for realism
  const sampleItemsLeft = [
    {
      id: 101, // Unique ID for store item
      imageUrl: "https://placehold.co/150x150/007bff/FFFFFF?text=Backpack",
      title: "Blue Backpack",
      price: 25.00,
      description: "Used once, great condition. Perfect for books.",
      owner_id: 2,
    },
    {
      id: 102,
      imageUrl: "https://placehold.co/150x150/28a745/FFFFFF?text=Calculator",
      title: "Graphing Calculator",
      price: 60.50,
      description: "TI-84 Plus, works perfectly. Includes cover.",
      owner_id: 2,
    }
  ];

  // NOTE: Items 103 and 104 are marked as being owned by Seller ID 3
  const sampleItemsRight = [
    {
      id: 103,
      imageUrl: "https://placehold.co/150x150/ffc107/000000?text=Lamp",
      title: "Desk Lamp",
      price: 10.00,
      description: "LED lamp, white color. Adjustable neck.",
      owner_id: 3,
    },
    {
      id: 104,
      imageUrl: "https://placehold.co/150x150/6f42c1/FFFFFF?text=Hoodie",
      title: "UConn Hoodie",
      price: 15.00,
      description: "Size M, lightly worn. Go Huskies!",
      owner_id: 3,
    }
  ];

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header title="Store" />

      {/* Store Body */}
      <div className="store-body">

        <div className="store-columns">

          {/* LEFT SIDE COLUMN */}
          <div className="store-column">
            {sampleItemsLeft.map((item) => (
              <Itemcard
                key={item.id}
                id={item.id}
                imageUrl={item.imageUrl}
                title={item.title}
                price={item.price}
                description={item.description}
                owner_id={item.owner_id}
              />
            ))}
          </div>

          {/* RIGHT SIDE COLUMN */}
          <div className="store-column">
            {sampleItemsRight.map((item) => (
              <Itemcard
                key={item.id}
                id={item.id}
                imageUrl={item.imageUrl}
                title={item.title}
                price={item.price}
                description={item.description}
                owner_id={item.owner_id}
              />
            ))}
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Store;