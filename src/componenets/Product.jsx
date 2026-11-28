import { memo } from "react";

const Product = ({ name, price, image, setCount }) => {
  console.log("memo");
  return (
    <div className="product">
      <img src={image} alt="image not found" />
      <h3 className="title">{name}</h3>
      <p className="price">{price}$</p>
      <button
        onClick={() => {
          setCount((prev) => prev + 1);
          console.log("Product added");
        }}
      >
        Add To Product
      </button>
    </div>
  );
};

export default memo(Product);
