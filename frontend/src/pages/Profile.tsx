import React from "react";
import Header from "../components/Header"; // adjust path if needed

const Profile: React.FC = () => {
  return (
    <div>
      <Header title="Profile" />
      <div style={{ padding: "20px" }}>
        <p>This is the Profile page.</p>
      </div>
    </div>
  );
};

export default Profile;
