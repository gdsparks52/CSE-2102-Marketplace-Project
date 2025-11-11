import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer"; // import the Footer component

const Profile: React.FC = () => {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header title="Profile" />
      
      <div style={{ flex: 1, padding: "20px", marginTop: "70px" }}>
        <p>This is the Profile page.</p>
      </div>
      
      <Footer />
    </div>
  );
};

export default Profile;
