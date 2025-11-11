import React, { useState } from "react";
import "./RequestItem.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const RequestItem: React.FC = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(25);
  const [pickup, setPickup] = useState(true);
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  return (
    <div className="request-page">
      <Header title="Request an item" />

      <main className="request-content">
        {/* Left: Image Upload */}
        <div className="image-upload">
          <label className="image-placeholder">
            +
            <input type="file" accept="image/*" style={{ display: "none" }} />
          </label>
        </div>

        {/* Right: Form */}
        <div className="form-fields">
          <label>
            Name:
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter item name"
            />
          </label>

          <label>
            Description:
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter item description"
            />
          </label>

          <label>
            Price: ${price}
            <input
              type="range"
              min="0"
              max="100"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
            />
          </label>

          <label className="pickup-toggle">
            Pickup:
            <input
              type="checkbox"
              checked={pickup}
              onChange={() => setPickup(!pickup)}
            />
          </label>

          <label>
            Tags:
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
              placeholder="Type and press Enter"
            />
          </label>

          <div className="tag-list">
            {tags.map((tag) => (
              <span key={tag} className="tag-bubble">
                {tag}
                <button onClick={() => removeTag(tag)}>&times;</button>
              </span>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default RequestItem;
