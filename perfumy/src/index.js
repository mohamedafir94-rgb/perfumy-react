import ReactDOM from "react-dom/client";
import "./style.css";


import Navbar from './components/navbar'
import Search from './components/search'
import Product from './components/product'
import Abouts from "./components/about"
import Footer from './components/footer'






const root = ReactDOM.createRoot(document.getElementById("root"));
root.render();







root.render(
  <div>
    <Navbar></Navbar>
    <Search></Search>
    <Product></Product>
    <Abouts></Abouts>
    <Footer></Footer>
  </div>,
);
