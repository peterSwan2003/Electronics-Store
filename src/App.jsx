import { useState } from "react";
import "./App.css";
import Product from "./componenets/Product";
const products = [
  {
    id: 1,
    name: "iphone 15",
    price: 500,
    Image: `${import.meta.env.BASE_URL}images/th.jpg`,
  },
  {
    id: 2,
    name: "samsung s25 ultra",
    price: 650,
    Image: `${import.meta.env.BASE_URL}images/th (2).jpg`,
  },
  {
    id: 3,
    name: "head phone",
    price: 20,
    Image: `${import.meta.env.BASE_URL}images/th (3).jpg`,
  },
  {
    id: 4,
    name: "laptop hp",
    price: 450,
    Image: `${import.meta.env.BASE_URL}images/th (4).jpg`,
  },
  {
    id: 5,
    name: "laptop lenovo",
    price: 400,
    Image: `${import.meta.env.BASE_URL}images/th (5).jpg`,
  },
  {
    id: 6,
    name: "laptop toshiba",
    price: 275,
    Image: `${import.meta.env.BASE_URL}images/th (6).jpg`,
  },
  {
    id: 7,
    name: "keyboard gaming",
    price: 150,
    Image: `${import.meta.env.BASE_URL}images/th (7).jpg`,
  },
  {
    id: 8,
    name: "mouse wireless",
    price: 35,
    Image: `${import.meta.env.BASE_URL}images/th (8).jpg`,
  },
  {
    id: 9,
    name: "ring light",
    price: 35,
    Image: `${import.meta.env.BASE_URL}images/th (9).jpg`,
  },
];
function App() {
  const [count, setCount] = useState(0);
  return (
    <div className="container">
      <div className="home">
        <h1 className="electronics-store">
          Electronics <span>Store</span>
        </h1>
        <p className="wellcom">wellcome to our store</p>
      </div>
      <h2> products : {count} </h2>
      <products>
        {products.map((product) => (
          <Product
            key={product.id}
            name={product.name}
            price={product.price}
            image={product.Image}
            setCount={setCount}
          />
        ))}
      </products>
    </div>
  );
}

export default App;
