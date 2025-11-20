import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./MyPurchases.css";

const MyPurchases: React.FC = () => {
  return (
    <div className="purchases-page">
      <Header title="My Purchases" />
      <Footer />
    </div>
  );
};


export default MyPurchases;