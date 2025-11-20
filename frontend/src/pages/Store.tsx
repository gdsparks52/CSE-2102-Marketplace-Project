import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Itemcard from "../components/Itemcard";
import "./Store.css";

const Store: React.FC = () => {
  const sampleItemsLeft = [
    {
      id: 101,
      imageUrl: "https://placehold.co/180x180/b5b5b5/363636?text=Backpack",
      title: "Blue Backpack",
      price: 25.0,
      description: "Used once, great condition. Perfect for books.",
      owner_id: 2,
    },
    {
      id: 102,
      imageUrl: "https://placehold.co/180x180/b5b5b5/363636?text=Calculator",
      title: "Graphing Calculator",
      price: 60.5,
      description: "TI-84 Plus, works perfectly. Includes cover.",
      owner_id: 2,
    },
  ];

  const sampleItemsRight = [
    {
      id: 103,
      imageUrl: "https://placehold.co/180x180/b5b5b5/363636?text=Lamp",
      title: "Desk Lamp",
      price: 10.0,
      description: "LED lamp, white color. Adjustable neck.",
      owner_id: 3,
    },
    {
      id: 104,
      imageUrl: "https://placehold.co/180x180/b5b5b5/363636?text=Hoodie",
      title: "UConn Hoodie",
      price: 15.0,
      description: "Size M, lightly worn. Go Huskies!",
      owner_id: 3,
    },
  ];

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header title="Store" />

      <div className="store-body">
        <div className="store-columns">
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
