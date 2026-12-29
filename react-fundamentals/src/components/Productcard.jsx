
import { useState } from "react";

function SingleProduct({ name, price, category, image, onAdd }) {
  return (
    <div className="product-card">

      <div className="product-image">
        <img src={image} alt={name} />
      </div>

      <p className="category">{category}</p>

      <h3>{name}</h3>

      <h2>₹{price.toLocaleString("en-IN")}</h2>

      <button onClick={onAdd}>
        Add to Cart
      </button>

    </div>
  );
}

function ProductCard() {
  const [cart, setCart] = useState(0);

  const products = [
    {
      id: 1,
      name: "MacBook Air",
      price: 100900,
      category: "Electronics",
      image: "https://placehold.co/300x180/e0ecff/2457a6?text=Laptop"
    },
    {
      id: 2,
      name: "Wireless Headphones",
      price: 1400,
      category: "Electronics",
      image: "https://placehold.co/300x180/fff0cf/9b5a00?text=Headphones"
    },
    {
      id: 3,
      name: "Smart Watch",
      price: 8000,
      category: "Wearables",
      image: "https://placehold.co/300x180/fce0ef/a51b64?text=Watch"
    },
    {
      id: 4,
      name: "Coffee Mug Set",
      price: 495,
      category: "Home",
      image: "https://placehold.co/300x180/d8f8e9/087c58?text=Coffee+Mug"
    }
  ];

  function addToCart() {
    setCart(cart + 1);
  }

  return (
    <div>

      <p>Cart Items: {cart}</p>

      <div className="product-list">

        {products.map((product) => (
          <SingleProduct
            key={product.id}
            name={product.name}
            price={product.price}
            category={product.category}
            image={product.image}
            onAdd={addToCart}
          />
        ))}

      </div>

    </div>
  );
}

export default ProductCard;
