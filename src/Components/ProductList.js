import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  if (loading) return <p>Đang tải dữ liệu...</p>;

  return (
    <div className="container">
      <h1>Danh sách sản phẩm</h1>
      <Link to="/">⬅ Quay lại</Link>
      <ul>
        {products.map((product) => (
          <li key={product.id} style={{ marginBottom: 10 }}>
            <Link to={`/products/${product.id}`}>
              {product.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
