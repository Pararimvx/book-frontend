import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [book, setBook] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://cuddly-barnacle-v6qxv6j7xj9wf6w7-5000.app.github.dev/books");
        const result = await response.json();
        setBook(result.books);
      } catch (err) {
        console.log(err.message);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="container">
      <h1 className="title">Anime E-Book Store</h1>

      <div className="grid">
        {book.map((b) => (
          <div className="card" key={b.id}>
            <div className="image-wrapper">
              <img src={b.image_url} alt={b.title} />
              <span className="price-badge">${b.price}</span>
            </div>

            <div className="card-content">
              <h3>{b.title}</h3>
              <p className="author">{b.author}</p>
              <button className="btn">Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;