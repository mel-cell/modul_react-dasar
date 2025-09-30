// App.js

import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { fetchRestaurants, searchRestaurants } from "./lib/api";
import Layout from "./components/layout";

const App = () => {
  // State untuk menyimpan data restoran
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State untuk search
  const [searchResults, setSearchResults] = useState({ error: false, founded: 0, restaurants: [] });
  const [searchLoading, setSearchLoading] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const searchQuery = searchParams.get('q') || '';

  // useEffect akan dipanggil saat komponen dimuat ke dalam DOM
  useEffect(() => {
    // Fungsi untuk mengambil data dari API
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        if (searchQuery) {
          const results = await searchRestaurants(searchQuery);
          setSearchResults(results);
        } else {
          const data = await fetchRestaurants();
          setRestaurants(data);
          setSearchResults({ error: false, founded: 0, restaurants: [] });
        }
      } catch (err) {
        setError('Gagal mengambil data restoran. Silakan coba lagi.');
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    // Memanggil fungsi fetchData
    fetchData();
  }, [searchQuery]); // useEffect dipanggil saat searchQuery berubah

  const handleSearch = (query) => {
    setSearchParams({ q: query });
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <Layout>
      <div>
        <h1>Data Restoran</h1>
        <div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Cari restoran berdasarkan nama, kategori, atau menu..."
          />
        </div>
        {searchResults.founded > 0 && (
          <div>
            <p>Ditemukan {searchResults.founded} restoran untuk "{searchQuery}"</p>
          </div>
        )}
        {searchResults.error && <p>Error: Tidak ada hasil pencarian.</p>}
        <ul>
          {/* Menggunakan map untuk merender data ke dalam elemen */}
          {(searchResults.founded > 0 ? searchResults.restaurants : restaurants).map((restaurant) => (
            <div key={restaurant.id}>
              <li>{restaurant.name}</li>
              <p>{restaurant.description}</p>
              <button onClick={() => navigate(`/restaurant/${restaurant.id}`)}>Lihat Detail</button>
            </div>
          ))}
        </ul>
      </div>
    </Layout>
  );
};

export default App;