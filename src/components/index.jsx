import "./style.css";

function ProductCard({ product, deleteProduct }) {
 

  return (
    <div className="card">
      <p>{product.description}</p>
      <img src={product.img} alt="" />
      <h2>{product.price}</h2>
      <h2>{product.title}</h2>
      <div>
        <button>Edit</button>
        <button onClick={() => deleteProduct(product.id)}>Delete</button>
      </div>
    </div>
  );
}

export default ProductCard;
