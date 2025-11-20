import React, { useState } from "react";
import "./RequestItem.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const RequestItem: React.FC = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();

      if (tagInput.length > 20) return;
      if (tags.length >= 5) return;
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
        
        {/* IMAGE UPLOAD */}
        <div className="image-upload">
          <label className="image-placeholder">
            +
            <input type="file" accept="image/*" style={{ display: "none" }} />
          </label>
        </div>

        {/* RIGHT SIDE */}
        <div className="form-fields">

          {/* NAME + PRICE */}
          <div className="row-two">
            <label className="half-field">
              Name:
              <input
                type="text"
                className="text-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter item name..."
              />
            </label>

            <label className="half-field">
              Price:
              <input
                type="text"
                className="text-input"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Enter a price..."
              />
            </label>
          </div>

          {/* DESCRIPTION */}
          <div className="description-wrapper">
            <label>
              Description:
              <textarea
                className="text-area"
                value={description}
                onChange={(e) => {
                  if (e.target.value.length <= 500) {
                    setDescription(e.target.value);
                  }
                }}
                placeholder="Enter item description..."
              />
            </label>

            <span className="char-count">{description.length} / 500</span>
          </div>

          {/* TAG INPUT */}
          <label>
            Tags:
            <div className="tag-input-wrapper">
              <input
                type="text"
                className="tag-input"
                value={tagInput}
                onChange={(e) => {
                  if (e.target.value.length <= 20) {
                    setTagInput(e.target.value);
                  }
                }}
                onKeyDown={handleTagKeyDown}
                placeholder="Type and press Enter..."
              />
              <span className="tag-limit-text">(Max tags: 5)</span>
            </div>
          </label>

          {/* TAG LIST BOX */}
          <div className="tag-list-box">
            {tags.map((tag) => (
              <span key={tag} className="tag-bubble">
                {tag}
                <button onClick={() => removeTag(tag)}>&times;</button>
              </span>
            ))}
          </div>

          {/* REQUEST BUTTON */}
          <button className="request-button">Request Item</button>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default RequestItem;
