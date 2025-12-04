import React, { useState, useEffect } from "react";
import type { ChangeEvent } from "react";
import { ShoppingCart, Tag, ShieldCheck } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Profile.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNotification } from "../context/NotificationContext";

const API_BASE_URL = "http://localhost:5000";

const Profile: React.FC = () => {
  const { addNotification } = useNotification();
  const navigate = useNavigate();
  const { user, updateProfilePic, verifyUser } = useAuth();
  const [verificationStatus, setVerificationStatus] = useState<'idle' | 'success' | 'failed'>('idle');

  useEffect(() => {
    if (user?.verified) {
        setVerificationStatus('success');
    }
  }, [user]);

  /* handles profile picture upload + preview */
  const handleImageUpload = async(e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && user) {
      const formData = new FormData();
        formData.append("image", file);
        try {
            const res = await fetch(`${API_BASE_URL}/users/${user.uid}/upload-pic`, {
                method: "POST",
                body: formData,
            });
            if (res.ok) {
                const data = await res.json();
                // Update global state so it persists on refresh
                updateProfilePic(data.image_path);
                addNotification(
                  "Profile Update",
                  "Your profile picture has been successfully updated.",
                  "success"
                );
                alert("Profile picture updated!");
            } else {
                addNotification(
                  "Profile Update",
                  "Your profile picture failed to update.",
                  "error"
                );
                alert("Failed to upload image");
            }
        } catch (err) {
            console.error(err);
            addNotification(
              "Profile Update",
              "Server side error. Please try again later.",
              "error"
            );
            alert("Server error during upload");
        }
    }
  };

  const handleVerification = async () => {
    if (!user) return;
    
    // If already verified, do nothing
    if (user.verified) return;

    try {
        const res = await fetch(`${API_BASE_URL}/users/${user.uid}/verify`, {
            method: "POST",
        });

        const data = await res.json();

        if (res.ok) {
            // Success: Green Icon + Global Update
            setVerificationStatus('success');
            verifyUser(); // Updates AuthContext
            addNotification(
              "Account Security",
              "Your account has been successfully verified via email.",
              "success"
            );
            alert("Approved! Your account is now verified.");
        } else {
            // Failure: Red Icon
            setVerificationStatus('failed');
            addNotification(
                "Account Security",
                `Verification failed: ${data.message || "Email domain not allowed."}`,
                "error"
            );
            alert(data.message || "Verification failed.");
        }
    } catch (err) {
        console.error(err);
        setVerificationStatus('failed');
        addNotification(
          "System",
          "Server error during verification.",
          "error"
        );
        alert("Server error during verification.");
    }
  };

  // Helper to determine icon color
  const getShieldColor = () => {
    if (verificationStatus === 'success') return "text-green-500"; // Green
    if (verificationStatus === 'failed') return "text-red-500";   // Red
    return "text-gray-400"; // Grey (Default)
  };

  const getProfileSrc = () => {
    if (user?.profile_pic) {
        return `${API_BASE_URL}/uploads/${user.profile_pic.split('/').pop()}`;
    }
    return null;
  };
  const currentImage = getProfileSrc();

  return (
    <>
      <Header title="Profile" />

      <div className="profile-container">

        {/* wrapper controlling layout of picture + buttons */}
        <div className="profile-content-wrapper">

          {/* LEFT: profile image + upload */}
          <div className="profile-left">
            <div className="profile-pic-wrapper">
              {currentImage ? (
                <img src={currentImage} alt="Profile" className="profile-pic" />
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

            <button 
                className="profile-button" 
                onClick={handleVerification}
                style={{ cursor: user?.verified ? 'default' : 'pointer' }}
            >
              <span>
                {verificationStatus === 'success' ? "Account Verified" : "Verify Account (UConn)"}
              </span>
              <ShieldCheck className={`icon ${getShieldColor()}`} />
            </button>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Profile;
