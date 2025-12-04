import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Itemcard from "../components/Itemcard";
import { useAuth } from "../context/AuthContext";
import StoreHover from "../components/StoreHover";
import { useCart } from "../context/CartContext";
import "./Store.css";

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
  const { addToCart, buyItems } = useCart();
  
  // --- FILTER STATES ---
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [tag, setTag] = useState("");
  const [sortOrder, setSortOrder] = useState("desc");
  const [itemType, setItemType] = useState("all");

  // Tracks which item is selected for the hover popup
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  useEffect(() => {
    let url = `http://localhost:5000/items?sort=${sortOrder}`;
    
    if (user) url += `&exclude_owner_id=${user.uid}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    if (minPrice) url += `&min_price=${minPrice}`;
    if (maxPrice) url += `&max_price=${maxPrice}`;
    if (tag) url += `&tag=${encodeURIComponent(tag)}`;
    if (itemType !== "all") url += `&type=${itemType}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
      })
      .catch((err) => console.error("Failed to load store items:", err));
  }, [user, search, minPrice, maxPrice, tag, sortOrder, itemType]);


  // Normalize item object so hover + cart both use same shape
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

  // Add selected item into cart
  const handleAddToCart = async () => {
    if (!selectedItem) return;
    const formattedItem = formatItem(selectedItem);
    const success = await addToCart(formattedItem);
    if (success) alert(`Added "${formattedItem.name}" to cart.`);
  };

  // Buy Now = add to cart + instant checkout
  const handleBuyNow = async () => {
    if (!selectedItem) return;
    const formattedItem = formatItem(selectedItem);
    await addToCart(formattedItem);
    const success = await buyItems();
    alert(success ? `Successfully bought ${formattedItem.name}!` : "Failed to complete purchase.");
  };

  // Fetch store items (excluding user's own items if logged in)
  useEffect(() => {
    const fetchUrl = user
      ? `http://localhost:5000/items?exclude_owner_id=${user.uid}`
      : "http://localhost:5000/items";

    fetch(fetchUrl)
      .then((res) => res.json())
      .then((data) => {
        setItems(data); // Load all visible items
      })
      .catch((err) => console.error("Failed to load store items:", err));
  }, [user]);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header title="Store" />
      
      {/* --- FILTER BAR --- */}
      <div className="filter-bar" style={{ marginTop: "60px", padding: "40px 40px 30px 40px", background: "#f8f9fa", display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
        
        <input
          type="text"
          placeholder="Search items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{padding: "8px", borderRadius: "4px", border: "1px solid #ddd"}}
        />
        <input
          type="number"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          style={{padding: "8px", width: "100px", borderRadius: "4px", border: "1px solid #ddd"}}
        />
        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          style={{padding: "8px", width: "100px", borderRadius: "4px", border: "1px solid #ddd"}}
        />
        <input
          type="text"
          placeholder="Filter by Tag"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          style={{padding: "8px", borderRadius: "4px", border: "1px solid #ddd"}}
        />
        <select
          value={itemType}
          onChange={(e) => setItemType(e.target.value)}
          style={{padding: "8px", borderRadius: "4px", border: "1px solid #ddd"}}
        >
          <option value="all">All Items</option>
          <option value="listing">For Sale Only</option>
          <option value="request">Requests Only</option>
        </select>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          style={{padding: "8px", borderRadius: "4px", border: "1px solid #ddd"}}
        >
          <option value="desc">Newest First</option>
          <option value="asc">Oldest First</option>
        </select>
      </div>

      {/* Main store scrollable area */}
      <div className="store-body">
        <div className="store-grid">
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
                  // Populate hover popup details
                  setSelectedItem({
                    ...item,
                    title: item.name,
                    imageUrl: item.image_path
                      ? `http://localhost:5000/uploads/${item.image_path.split("/").pop()}`
                      : "https://placehold.co/180x180/b5b5b5/363636?text=No+Image",
                  })
                }
              />
            ))
          ) : (
            <p className="empty-store-text">
              No items available in the store right now.
            </p>
          )}
        </div>
      </div>

      {/* Item details hover popup */}
      <StoreHover isOpen={!!selectedItem} onClose={() => setSelectedItem(null)}>
        {selectedItem && (
          <div className="hover-box-content">
            {/* Large preview image */}
            <img
              src={selectedItem.imageUrl}
              alt={selectedItem.title}
              className="hover-box-image"
            />

            <div className="hover-box-text">
              {/* Item name */}
              <p className="hover-line">
                <b>Item:</b>{" "}
                <span className="hover-value-blue">{selectedItem.title}</span>
              </p>

              {/* Placeholder fields left unchanged */}
              <p className="hover-line">
                <b>Seller Username:</b>
              </p>

              <p className="hover-line">
                <b>Date Added:</b>
              </p>

              {/* Price */}
              <p className="hover-line">
                <b>Price:</b>{" "}
                <span className="hover-value-bold">
                  ${selectedItem.price.toFixed(2)}
                </span>
              </p>

              {/* Description */}
              <p className="hover-line">
                <b>Description:</b>
              </p>

              {/* Scrollable text area */}
              <div className="hover-description-box">
                {selectedItem.description}
              </div>

              {/* Buttons at bottom of hover */}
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
