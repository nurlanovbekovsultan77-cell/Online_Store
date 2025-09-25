import { useState } from "react";
import "./App.css";
import axios from "axios";
import { useEffect } from "react";
import ProductCard from "./components/ProductCard";

const API = "https://68d269b4cc7017eec543c2ab.mockapi.io/api/v1/products";

function App() {
  const [todos, setTodos] = useState([]);
  const [newProduct, setNewProduct] = useState({
    title: "",
    price: "",
    img: "",
    description: "",
  });
  async function addProduct() {
    if (
      newProduct.title.trim() &&
      newProduct.price.trim() &&
      newProduct.img.trim() &&
      newProduct.description.trim()
    ) {
      const res = await axios.post(API, newProduct);
      if (res.status == 201) {
        setNewProduct({
          title: "",
          price: "",
          img: "",
          description: "",
        });
        getTodos();
      }
    }
  }

  async function getTodos() {
    const { data } = await axios.get("");
    setTodos(data);
    console.log(data);
  }
  async function deleteProduct(id) {
    const confirmChek = confirm("Are you sure want to delete this product? ");
    console.log(confirmChek);
    if (confirmChek) {
      const response = await axios.delete(`${API}/${id}`);
      console.log(response);

      if (response.status == 200) {
        getTodos();
      }
    }
  }

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <div>
      <div className="form">
        <h1>Add new Product</h1>
        <input
          type="text"
          placeholder="Product Title"
          value={newProduct.title}
          onChange={(e) =>
            setNewProduct({ ...newProduct, title: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Price"
          value={newProduct.price}
          onChange={(e) =>
            setNewProduct({ ...newProduct, price: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Product Image"
          value={newProduct.img}
          onChange={(e) =>
            setNewProduct({ ...newProduct, img: e.target.value })
          }
        />
        <textarea
          type="text"
          placeholder="Product Description"
          value={newProduct.description}
          onChange={(e) =>
            setNewProduct({ ...newProduct, description: e.target.value })
          }
        />
        <button onClick={addProduct}>Add Product</button>
      </div>
      <div className="product-cards">
        {todos.map((obj, index) => (
          <ProductCard
            product={obj}
            key={index}
            deleteProduct={deleteProduct}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
