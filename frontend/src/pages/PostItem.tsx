import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import "./PostItem.css";

const PostItem: React.FC = () => {
  const { user } = useAuth(); // Get current user
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  /* TAG LOGIC */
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

  /* IMAGE LOGIC */
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);

      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  /* SUBMIT */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      alert("You must be logged in to post an item.");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("description", description);
    formData.append("tags", JSON.stringify(tags));
    // ADDED: Pass the hardcoded owner_id (seller ID) to the backend
    formData.append("owner_id", user.uid.toString());
    if (image) formData.append("image", image);

    try {
      // NOTE: Remove the alert() and use custom UI for messages instead
      // but keeping it here as it was in your original code.

      const res = await fetch("http://localhost:5000/items", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        // Attempt to parse the error message from the backend
        const errorText = await res.text();
        console.error("Failed to post item:", errorText);
        alert(`Failed to post item. Error: ${errorText.substring(0, 50)}...`);
        return;
      }

      alert("Item posted! It will now appear in your Listings and the Store.");
      navigate("/mylistings");
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div className="post-item-page">
      <Header title="Post an Item" />

      <main className="post-item-content">
        
        {/* IMAGE UPLOAD */}
        <div className="image-upload">
          <label className="image-placeholder">
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="image-preview" />
            ) : (
              "+"
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: "none" }}
            />
          </label>
        </div>

        {/* RIGHT SIDE */}
        <form className="post-form" onSubmit={handleSubmit}>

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

          {/* SUBMIT BUTTON */}
          <button className="submit-button">Post Item</button>

        </form>
      </main>

      <Footer />
    </div>
  );
};

export default PostItem;