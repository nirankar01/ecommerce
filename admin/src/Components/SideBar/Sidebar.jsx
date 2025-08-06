import React from "react";
import "./Sidebar.css";
import { Link } from "react-router-dom";
import add_product_icon from "../../Assets/Product_Cart.svg";
import add_list_icon from "../../Assets/Product_list_icon.svg";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <Link  to="/addproduct" className='link'>
        <div className="sidebar-item">
          <img src={add_product_icon} alt="" />
          <p>add product</p>
        </div>
      </Link>
      <Link  to="listproduct" className='link'>
        <div className="sidebar-item">
          <img src={add_list_icon} alt="" />
          <p>Product List</p>
        </div>
      </Link>
    </div>
  );
};

export default Sidebar;
