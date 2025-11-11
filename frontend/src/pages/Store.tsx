import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Store: React.FC = () => {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header title="Store" />
      <div style={{ flex: 1, padding: "20px", marginTop: "70px" }}>
        <p>This is the Store page.</p>
      </div>
      <Footer />
    </div>
  );
};

export default Store;

