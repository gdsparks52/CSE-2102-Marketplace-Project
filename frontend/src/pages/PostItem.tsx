import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./PostItem.css";
import { postItem } from "../api/postItem";

interface Item {
  id: number;
  name: string;
  description: string;
  price: number;
  owner_id?: number;
}

const PostItem: React.FC = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Fetch all items on component mount
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await fetch("http://localhost:5000/items");
        const data = await res.json();
        setItems(data);
      } catch (err) {
        console.error("Error fetching items:", err);
      }
    };
    fetchItems();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const itemData = { name, description, price: parseFloat(price) };

    try {
      const response = await fetch("http://localhost:5000/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          description,
          price: parseFloat(price),
        }),
      });

      if (!response.ok) {
        alert("Failed to post item");
        setLoading(false);
        return;
      }
      alert("Item posted successfully!");
      navigate("/");

      // Fetch updated items
      const res = await fetch("http://localhost:5000/items");
      const allItems = await res.json();
      setItems(allItems);
      // Clear form
      setName("");
      setDescription("");
      setPrice("");

    } catch (err) {
      console.error("Error posting item:", err);
      alert("Server error");
    }finally{
      setLoading(false);
    }
  };

  return (
    <div className="post-item-page">
      <Header title="Post an Item" />

      <div className="post-item-container">
        <div className="image-upload-box">
          <div className="plus-symbol">+</div>
        </div>

        <form className="item-form" onSubmit={handleSubmit}>
          <label>
            Name:
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>

          <label>
            Description:
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </label>

          <label>
            Price:
            <input
              type="number"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </label>

          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? "Posting..." : "Post Item"}
          </button>
        </form>
      </div>

      <Footer />
    </div>
  );
};

export default PostItem;