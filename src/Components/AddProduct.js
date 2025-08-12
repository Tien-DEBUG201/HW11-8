import { useState } from "react";
import { Link } from "react-router-dom";

export default function AddProduct() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("https://fakestoreapi.com/products", {
      method: "POST",
      body: JSON.stringify({
        title,
        price,
        description,
        image: "https://i.pravatar.cc",
        category: "electronics"
      }),
      headers: { "Content-Type": "application/json" }
    })
      .then(res => res.json())
      .then(data => {
        console.log("Sản phẩm đã thêm:", data);
        alert("Thêm sản phẩm thành công!");
      });
  };

  return (
    <div className="container">
      <h1>Thêm sản phẩm</h1>
      <Link to="/">⬅ Quay lại</Link>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Tiêu đề: </label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div>
          <label>Giá: </label>
          <input value={price} onChange={(e) => setPrice(e.target.value)} required />
        </div>
        <div>
          <label>Mô tả: </label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
        </div>
        <button type="submit">Thêm</button>
      </form>
    </div>
  );
}
