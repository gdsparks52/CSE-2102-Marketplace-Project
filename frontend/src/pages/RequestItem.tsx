import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RequestItem.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { useNotification } from "../context/NotificationContext";

const RequestItem: React.FC = () => {
  const { addNotification } = useNotification();
  const { user } = useAuth();
  const navigate = useNavigate();

  /* Form state */
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);

  /* Tag entry logic */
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

  /* Remove tag */
  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  /* Submit request */
  const handleRequest = async () => {
    if (!user) return alert("Please log in to request items.");

    const formData = new FormData();
    formData.append("name", `[REQUEST] ${name}`);
    formData.append("price", price);
    formData.append("description", description);
    formData.append("owner_id", user.uid.toString());

    try {
      const res = await fetch("http://localhost:5000/items", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        addNotification(
          "Item Request Posted",
          "Your item request has been posted successfully.",
          "success"
        );
        alert("Request posted! It will appear in your Listings.");
        navigate("/mylistings");
      } else {
        addNotification(
          "Item Request Failed",
          "Your item request has failed to post.",
          "error"
        );
        alert("Failed to post request.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="request-page">
      <Header title="Request an item" />

      <main className="request-content">

        {/* Left: upload placeholder */}
        <div className="image-upload">
          <label className="image-placeholder">
            +
            <input type="file" accept="image/*" style={{ display: "none" }} />
          </label>
        </div>

        {/* Right: request form */}
        <div className="form-fields">

          {/* Name + price */}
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

          {/* Description */}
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

          {/* Tag input */}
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

          {/* Tag list */}
          <div className="tag-list-box">
            {tags.map((tag) => (
              <span key={tag} className="tag-bubble">
                {tag}
                <button onClick={() => removeTag(tag)}>&times;</button>
              </span>
            ))}
          </div>

          {/* Submit */}
          <button className="request-button" onClick={handleRequest}>
            Request Item
          </button>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default RequestItem;
