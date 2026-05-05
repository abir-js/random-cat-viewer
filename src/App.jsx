import { useState } from "react";
import "./App.css";
import Loader from "./Loader"; // 

function App() {
  const [cat, setCat] = useState(null);
  const [loading, setLoading] = useState(false);

  const getCat = async () => {
    try {
      setLoading(true);
      setCat(null);

      const res = await fetch(
        "https://api.freeapi.app/api/v1/public/cats/cat/random",
      );
      const json = await res.json();

      setCat(json.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1 className="title">🐱 Cat Details App</h1>

      <button className="button" onClick={getCat} disabled={loading}>
        {loading ? "Loading..." : "Get Random Cat"}
      </button>

      {/* 👇 Use your Loader */}
      {loading && <Loader />}

      {/* 👇 Show data only when ready */}
      {cat && !loading && (
        <div className="card">
          <h2>{cat.name}</h2>

          <img src={cat.image} alt={cat.name} className="cat-image" />

          <div className="info">
            <p>
              <b>Origin:</b> {cat.origin}
            </p>
            <p>
              <b>Temperament:</b> {cat.temperament}
            </p>
            <p>
              <b>Life Span:</b> {cat.life_span} years
            </p>
            <p>
              <b>Weight:</b> {cat.weight.metric} kg
            </p>
          </div>

          <p className="description">{cat.description}</p>
        </div>
      )}
    </div>
  );
}

export default App;
