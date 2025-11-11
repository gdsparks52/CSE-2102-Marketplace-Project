import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./PostItem.css";

const PostItem: React.FC = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const itemData = { name, description, price: parseFloat(price) };

    try {
      const response = await fetch("http://localhost:5000/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(itemData),
      });

      if (response.ok) {
        alert("Item posted successfully!");
        navigate("/home");
      } else {
        alert("Failed to post item");
      }
    } catch (err) {
      console.error("Error posting item:", err);
      alert("Server error");
    }
  };

  return (
    <div className="post-item-page">
      <Header title="Post an item" />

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

          <button type="submit" className="submit-button">
            Post Item
          </button>
        </form>
      </div>

      <Footer />
    </div>
  );
};

export default PostItem;
