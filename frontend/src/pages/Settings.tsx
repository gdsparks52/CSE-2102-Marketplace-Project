import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Settings: React.FC = () => {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header title="Settings" />
      <div style={{ flex: 1, padding: "20px", marginTop: "70px" }}>
        <p>This is the Settings page.</p>
      </div>
      <Footer />
    </div>
  );
};

export default Settings;
