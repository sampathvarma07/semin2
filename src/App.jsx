import { useEffect, useState } from "react";

function App() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/category/electronics")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{textAlign:"center"}}>
      <h1>Electronics Products</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        products.map((item) => (
          <div key={item.id} style={{border:"1px solid gray", margin:"10px", padding:"10px"}}>
            <img src={item.image} width="100"/>
            <h3>{item.title}</h3>
            <p>Price: ${item.price}</p>
          </div>
        ))
      )}

    </div>
  );
}

export default App;