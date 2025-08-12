import { Link } from "react-router-dom";

export default function TrangChu() {
  return (
    <div className="container">
      <h1>Trang Chủ</h1>
      <nav>
        <Link to="/products" style={{ marginRight: 10 }}>Danh sách sản phẩm</Link>
        <Link to="/add">Thêm sản phẩm</Link>
      </nav>
    </div>
  );
}
