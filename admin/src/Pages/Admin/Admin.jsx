import React from "react";
import "./Admin.css";
import Sidebar from "../../Components/SideBar/Sidebar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AddProduct from "../../Components/AddProduct/AddProduct";
import ListProduct from "../../Components/ListProduct/ListProduct";

const Admin = () => {
  return (
    <BrowserRouter>
      <div className="admin">
        <Sidebar />
        <div className="page-content">
          <Routes>
            <Route path="/addproduct" element={<AddProduct />} />
            <Route path="/listproduct" element={<ListProduct />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default Admin;
