import "./App.css";
import Navbar from "./Components/Navbar/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Shop from "./Components/Pages/Shop";
import ShopCatagories from "./Components/Pages/ShopCatagories";
import Product from "./Components/Pages/Product";
import Cart from "./Components/Pages/Cart";
import LoginSignup from "./Components/Pages/LoginSignup";
import Hero from "./Components/Hero/Hero";
import men_banner from "./Components/asserts/banner_mens.png";
import women_banner from "./Components/asserts/banner_women.png";
import kids_banner from "./Components/asserts/banner_kids.png";

function App() {
  return (
    <div>
      {/* use for enable routing  and handle the URL */}
      <BrowserRouter>
        <Navbar />
        {/*Acts as a container for all the route definitions in your application.
        Ensures that only one route (the first matching one) is rendered at a time.*/}
        <Routes> 
          {/* ROUTE is key component which specifies the path , component is render when the path is match */}
          <Route path="/" element={<Shop />} />
          <Route
            path="/men"
            element={<ShopCatagories banner={men_banner} categories="men" />}
          />
          <Route
            path="/women"
            element={
              <ShopCatagories banner={women_banner} categories="women" />
            }
          />
          <Route
            path="/kids"
            element={<ShopCatagories banner={kids_banner} categories="kid" />}
          />
          <Route path="/product" element={<Product />}>
            <Route path=":productId" element={<Product />} />
          </Route>
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<LoginSignup />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
