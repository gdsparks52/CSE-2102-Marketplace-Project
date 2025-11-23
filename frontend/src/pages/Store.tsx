import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Itemcard from "../components/Itemcard";
import { useAuth } from "../context/AuthContext";
import StoreHover from "../components/StoreHover";
import { useCart } from "../context/CartContext";
import "./Store.css";

// Define the shape of data coming from the Python Backend
interface StoreItem {
  id: number;
  name: string;
  price: number;
  description: string;
  owner_id: number;
  image_path?: string;
}

const Store: React.FC = () => {
  const [items, setItems] = useState<StoreItem[]>([]);
  const { user } = useAuth();

  // --- STORE HOVER LOGIC ---
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  const { addToCart, buyItems } = useCart();

  const formatItem = (item: any) => ({
    id: item.id,
    name: item.name,
    price: item.price,
    description: item.description,
    owner_id: item.owner_id,
    imageUrl: item.image_path
      ? `http://localhost:5000/uploads/${item.image_path.split("/").pop()}`
      : item.imageUrl,
  });

  const handleAddToCart = () => {
    if (!selectedItem) return;

    const formattedItem = formatItem(selectedItem);
    addToCart(formattedItem);

    alert(`Added "${formattedItem.name}" to cart.`);
  };

  const handleBuyNow = async () => {
    if (!selectedItem) return;

    const formattedItem = formatItem(selectedItem);
    addToCart(formattedItem);

    const success = await buyItems();

    if (success) {
      alert(`Successfully bought ${formattedItem.name}!`);
    } else {
      alert("Failed to complete purchase.");
    }
  };

  // --- FETCH ITEMS FROM BACKEND ---
  useEffect(() => {
    const fetchUrl = user
      ? `http://localhost:5000/items?exclude_owner_id=${user.uid}`
      : "http://localhost:5000/items";

    fetch(fetchUrl)
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
      })
      .catch((err) => console.error("Failed to load store items:", err));
  }, [user]);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header title="Store" />

      <div className="store-body">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          {items.length > 0 ? (
            items.map((item) => (
              <Itemcard
                key={item.id}
                id={item.id}
                imageUrl={
                  item.image_path
                    ? `http://localhost:5000/uploads/${item.image_path.split("/").pop()}`
                    : "https://placehold.co/180x180/b5b5b5/363636?text=No+Image"
                }
                title={item.name}
                price={item.price}
                description={item.description}
                owner_id={item.owner_id}
                onClick={() =>
                  setSelectedItem({
                    ...item,
                    title: item.name,
                    imageUrl:
                      item.image_path
                        ? `http://localhost:5000/uploads/${item.image_path.split("/").pop()}`
                        : "https://placehold.co/180x180/b5b5b5/363636?text=No+Image",
                  })
                }
              />
            ))
          ) : (
            <p style={{ textAlign: "center", width: "100%", marginTop: "50px" }}>
              No items available in the store right now.
            </p>
          )}
        </div>
      </div>

      {/* STORE HOVER POPUP */}
      <StoreHover isOpen={!!selectedItem} onClose={() => setSelectedItem(null)}>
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
                <b>Seller Username:</b>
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
      </StoreHover>

      <Footer />
    </div>
  );
};

export default Store;
