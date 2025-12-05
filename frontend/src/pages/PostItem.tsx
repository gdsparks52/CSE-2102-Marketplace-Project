import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import "./PostItem.css";
import { useNotification } from "../context/NotificationContext";

const PostItem: React.FC = () => {
  const { addNotification } = useNotification();
  const { user } = useAuth(); // current logged-in user
  const navigate = useNavigate();

  // Form fields
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);

  // Image upload + preview
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  /* Handle Enter key for tag creation (max 5 tags, max 20 chars) */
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

  /* Remove tag from list */
  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  /* Convert selected file into preview + store file object */
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);

      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  /* Submit item to backend using FormData (supports image upload) */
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
    formData.append("owner_id", user.uid.toString()); // seller ID
    if (image) formData.append("image", image);

    try {
      const res = await fetch("http://localhost:5000/items", {
        method: "POST",
        body: formData,
      });

      /* On any backend failure, surface abbreviated error text */
      if (!res.ok) {
        const errorText = await res.text();
        console.error("Failed to post item:", errorText);
        addNotification(
          "Item Posting Failed",
          "Your item could not be posted. Please try again.",
          "error"
        );
        alert(`Failed to post item. Error: ${errorText.substring(0, 50)}...`);
        return;
      }

      addNotification(
        "Item Posted Successfully",
        "Your item has been successfully posted.",
        "error"
      );
      alert("Item posted! It will now appear in your Listings and the Store.");
      navigate("/mylistings"); // redirect after success
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div className="post-item-page">
      <Header title="Post an Item" />

      <main className="post-item-content">

        {/* Left side: image upload */}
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

        {/* Right side: form inputs */}
        <form className="post-form" onSubmit={handleSubmit}>

          {/* Name + price row */}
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

          {/* Description field + character counter */}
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

          {/* Tag input box */}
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

          {/* Existing tags (click × to remove) */}
          <div className="tag-list-box">
            {tags.map((tag) => (
              <span key={tag} className="tag-bubble">
                {tag}
                <button onClick={() => removeTag(tag)}>&times;</button>
              </span>
            ))}
          </div>

          {/* Submit */}
          <button className="submit-button">Post Item</button>

        </form>
      </main>

      <Footer />
    </div>
  );
};

export default PostItem;
