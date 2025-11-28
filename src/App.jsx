import { useState, useEffect } from 'react'

const API_KEY = "d3a1d75dc7bc322fdc59cdc198572053"; 

const POPULAR_API = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;
const SEARCH_API = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=`;
const IMG_PATH = "https://image.tmdb.org/t/p/w500";

function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const getMovies = (url) => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.results || []);
      });
  }

  useEffect(() => {
    getMovies(POPULAR_API);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm) {
      getMovies(SEARCH_API + searchTerm);
      setSearchTerm("");
    }
  };

  return (
    <div style={{ background: '#141414', minHeight: '100vh', color: 'white', fontFamily: 'Arial' }}>
      
      <header style={{ 
        background: '#000', padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 10px rgba(0,0,0,0.5)'
      }}>
        <h1 style={{ color: '#e50914', margin: 0, cursor: 'pointer' }} onClick={() => getMovies(POPULAR_API)}>
          MovieFlix 🍿
        </h1>
        <form onSubmit={handleSearch}>
          <input 
            type="text" placeholder="Caută un film..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
            style={{ padding: '10px', borderRadius: '20px', border: 'none', width: '250px', outline: 'none', background: '#333', color: 'white' }}
          />
        </form>
      </header>

      <div style={{ padding: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
        
        {movies.map((movie) => (
          <div 
            key={movie.id} 
            style={{ transition: '0.3s', cursor: 'pointer' }}
            onClick={() => window.open(`https://www.youtube.com/results?search_query=${movie.title} trailer`, '_blank')}
          >
            <img 
              src={movie.poster_path ? (IMG_PATH + movie.poster_path) : "https://via.placeholder.com/500x750?text=No+Image"} 
              alt={movie.title} 
              style={{ width: '100%', borderRadius: '10px' }} 
            />
            <div style={{ padding: '10px 0' }}>
              <h3 style={{ fontSize: '15px', margin: '0 0 5px 0' }}>{movie.title}</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#ccc' }}>
                <span>{movie.release_date ? movie.release_date.substring(0, 4) : '-'}</span>
                <span style={{ color: movie.vote_average >= 7 ? '#46d369' : 'orange', fontWeight: 'bold' }}>
                  {movie.vote_average.toFixed(1)}
                </span>
              </div>
            </div>
          </div>
        ))}
        
      </div>
    </div>
  );
}

export default App;