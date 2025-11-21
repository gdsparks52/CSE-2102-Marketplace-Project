import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Itemcard from "../components/Itemcard";
import HoverBox from "../components/HoverBox";
import { useCart } from "../context/CartContext";
import "./Store.css";

const Store: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<any | null>(null);
  const { addToCart, buyItems } = useCart();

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

  // -----------------------------------------------------
  // FIXED VERSION — ensures name field exists
  // -----------------------------------------------------
  const formatItem = (item: any) => ({
    id: item.id,
    name: item.title,           // IMPORTANT FIX
    price: item.price,
    description: item.description,
    owner_id: item.owner_id,
    imageUrl: item.imageUrl,
  });

  const handleAddToCart = () => {
    if (!selectedItem) return;

    const formattedItem = formatItem(selectedItem);
    addToCart(formattedItem);

    console.log(`Added "${formattedItem.name}" to cart.`);
  };

  const handleBuyNow = async () => {
    if (!selectedItem) return;

    const formattedItem = formatItem(selectedItem);
    addToCart(formattedItem, 1);

    const success = await buyItems();

    if (success) {
      alert(`Successfully bought ${formattedItem.name}! Check My Purchases page.`);
    } else {
      alert(`Failed to complete purchase.`);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header title="Store" />

      <div className="store-body">
        <div className="store-columns">
          <div className="store-column">
            {sampleItemsLeft.map((item) => (
              <Itemcard
                key={item.id}
                {...item}
                onClick={() => setSelectedItem(item)}
              />
            ))}
          </div>

          <div className="store-column">
            {sampleItemsRight.map((item) => (
              <Itemcard
                key={item.id}
                {...item}
                onClick={() => setSelectedItem(item)}
              />
            ))}
          </div>
        </div>
      </div>

      <HoverBox isOpen={!!selectedItem} onClose={() => setSelectedItem(null)}>
        {selectedItem && (
          <div className="hover-box-content">
            <img
              src={selectedItem.imageUrl}
              alt={selectedItem.title}
              className="hover-box-image"
            />

            <div className="hover-box-text">
              <p className="hover-line">
                <b>Item:</b>{" "}
                <span className="hover-value-blue">{selectedItem.title}</span>
              </p>

              <p className="hover-line">
                <b>Seller ID:</b>
              </p>

              <p className="hover-line">
                <b>Date Added:</b>
              </p>

              <p className="hover-line">
                <b>Price:</b>{" "}
                <span className="hover-value-bold">
                  ${selectedItem.price.toFixed(2)}
                </span>
              </p>

              <p className="hover-line">
                <b>Description:</b>
              </p>

              <div className="hover-description-box">
                {selectedItem.description}
              </div>

              <div className="hover-box-bottom-buttons">
                <button className="hover-add-btn" onClick={handleAddToCart}>
                  Add to Cart
                </button>

                <button className="hover-buy-btn" onClick={handleBuyNow}>
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        )}
      </HoverBox>

      <Footer />
    </div>
  );
};

export default Store;
