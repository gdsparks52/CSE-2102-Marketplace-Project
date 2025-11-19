import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./PostItem.css";

interface Item {
  id: number;
  name: string;
  description: string;
  price: number;
  owner_id?: number;
  image_path?: string;
}

const PostItem: React.FC = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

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

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Use FormData to handle file upload
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", parseFloat(price).toString());
      
      if (image) {
        formData.append("image", image);
      }

      const response = await fetch("http://localhost:5000/items", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        alert(errorData.error || "Failed to post item");
        setLoading(false);
        return;
      }
      alert("Item posted successfully!");
      navigate("/home");

      const res = await fetch("http://localhost:5000/items");
      const allItems = await res.json();
      setItems(allItems);
      
      // Reset form
      setName("");
      setDescription("");
      setPrice("");
      setImage(null);
      setImagePreview(null);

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
          {imagePreview ? (
            <img 
              src={imagePreview} 
              alt="Preview" 
              style={{ 
                width: "100%", 
                height: "100%", 
                objectFit: "cover",
                borderRadius: "8px"
              }} 
            />
          ) : (
            <div className="plus-symbol">+</div>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              opacity: 0,
              cursor: "pointer",
            }}
            id="image-upload-input"
          />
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