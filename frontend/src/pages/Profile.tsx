import React, { useState } from "react";
import type { ChangeEvent } from "react";
import { ShoppingCart, Tag, ShieldCheck } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Profile.css";
import { useNavigate } from "react-router-dom";

const Profile: React.FC = () => {
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const navigate = useNavigate();

  /* handles profile picture upload + preview */
  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfilePic(imageUrl);
    }
  };

  return (
    <>
      <Header title="Profile" />

      <div className="profile-container">

        {/* wrapper controlling layout of picture + buttons */}
        <div className="profile-content-wrapper">

          {/* LEFT: profile image + upload */}
          <div className="profile-left">
            <div className="profile-pic-wrapper">
              {profilePic ? (
                <img src={profilePic} alt="Profile" className="profile-pic" />
              ) : (
                <div className="profile-placeholder">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="profile-svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 14c-3.866 0-7 3.134-7 7h14c0-3.866-3.134-7-7-7zm0-10a4 4 0 110 8 4 4 0 010-8z"
                    />
                  </svg>
                </div>
              )}
            </div>

            <label htmlFor="file-upload" className="upload-label">
              Change Photo
            </label>
            <input
              id="file-upload"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="file-input"
            />
          </div>

          {/* RIGHT: account navigation buttons */}
          <div className="profile-right">
            <button
              className="profile-button"
              onClick={() => navigate("/MyPurchases")}
            >
              <span>My Purchases</span>
              <ShoppingCart className="icon" />
            </button>

            <button
              className="profile-button"
              onClick={() => navigate("/MyListings")}
            >
              <span>My Listings</span>
              <Tag className="icon" />
            </button>

            <button className="profile-button">
              <span>Enter UConn email to verify account</span>
              <ShieldCheck className="icon" />
            </button>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Profile;
