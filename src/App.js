import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductList from "./Components/ProductList";
import ProductDetail from "./Components/ProductDetail";
import AddProduct from "./Components/AddProduct";
import TrangChu from "./Components/Trangchu";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TrangChu/>} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/add" element={<AddProduct />} />
      </Routes>
    </Router>
  );
}

export default App;
