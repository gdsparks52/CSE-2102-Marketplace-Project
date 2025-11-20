import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Itemcard from "../components/Itemcard";
import "./Store.css"; // make sure this file exists

const Store: React.FC = () => {
  // temporary sample data
  const sampleItemsLeft = [
    {
      imageUrl: "https://via.placeholder.com/80",
      title: "Blue Backpack",
      price: "$25",
      description: "Used once, great condition."
    },
    {
      imageUrl: "https://via.placeholder.com/80",
      title: "Graphing Calculator",
      price: "$60",
      description: "TI-84 Plus, works perfectly."
    }
  ];

  const sampleItemsRight = [
    {
      imageUrl: "https://via.placeholder.com/80",
      title: "Desk Lamp",
      price: "$10",
      description: "LED lamp, white color."
    },
    {
      imageUrl: "https://via.placeholder.com/80",
      title: "UConn Hoodie",
      price: "$15",
      description: "Size M, lightly worn."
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
            {sampleItemsLeft.map((item, index) => (
              <Itemcard
                key={index}
                imageUrl={item.imageUrl}
                title={item.title}
                price={item.price}
                description={item.description}
              />
            ))}
          </div>

          {/* RIGHT SIDE COLUMN */}
          <div className="store-column">
            {sampleItemsRight.map((item, index) => (
              <Itemcard
                key={index}
                imageUrl={item.imageUrl}
                title={item.title}
                price={item.price}
                description={item.description}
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
