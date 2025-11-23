import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Itemcard from "../components/Itemcard";
import { useAuth } from "../context/AuthContext";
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
  const { user } = useAuth(); // Get current user to filter items

  useEffect(() => {
    // If logged in, exclude own items. If not, fetch all available.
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
        {/* We use a single container for the dynamic list. 
            Ensure .store-body or a new class in Store.css uses 
            display: flex; flex-wrap: wrap; or display: grid; */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center", padding: "20px" }}>
          {items.length > 0 ? (
            items.map((item) => (
              <Itemcard
                key={item.id}
                id={item.id}
                // Check if image_path exists, otherwise use placeholder
                imageUrl={
                  item.image_path
                    ? `http://localhost:5000/uploads/${item.image_path.split("/").pop()}`
                    : "https://placehold.co/180x180/b5b5b5/363636?text=No+Image"
                }
                title={item.name} // DB uses 'name', Component expects 'title'
                price={item.price}
                description={item.description}
                owner_id={item.owner_id}
              />
            ))
          ) : (
            <p style={{ textAlign: "center", width: "100%", marginTop: "50px" }}>
              No items available in the store right now.
            </p>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Store;