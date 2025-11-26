import './App.css'
import SearchForm from './components/SearchForm'
import BookList from './components/BookList'
import { useState, useEffect } from 'react'
import axios from 'axios';

function App() {

  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const token = "MY_TOKEN";

  const handleSearch = (searchQuery) => {
    setLoading(true);
    setQuery(searchQuery);
  }

  const fetchBooks = async () => {
    if (!query) return;

    try {
      // const response = await axios.get(`https://openlibrary.org/subjects/${query}.json`); // CORS issue
      const response = await axios.get('./science.json'); // Local JSON file to avoid CORS issue
      setBooks(response.data.works || []);
    } catch (error) {
      setError("Error fetching books");
      console.error("Error fetching books:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBooks();
    setLoading(false);
  }, [query]);

  return (
    <div className="App flex flex-col items-center justify-center min-h-screen w-full mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold">Welcome to the Book Search App</h1>
      <p className="mt-4 text-lg">Use the search form to find your favorite books.</p>
      <SearchForm onSearch={handleSearch} />
      {loading && <p className='w-full text-center'>Loading...</p>}
      {error && <p className='w-full text-center text-red-500'>{error}</p>}
      <BookList books={books} />
    </div>
  )
}

export default App
