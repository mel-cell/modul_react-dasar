# Implementasi Fitur Search Restaurant

## Deskripsi
Fitur ini memungkinkan pencarian restoran berdasarkan nama, kategori, dan menu menggunakan endpoint API `/search?q=<query>`. 
- **Method**: GET
- **URL**: `https://restaurant-api.dicoding.dev/search?q=<query>`
- **Response Format**:
  ```json
  {
    "error": false,
    "founded": 1,
    "restaurants": [
        {
            "id": "fnfn8mytkpmkfw1e867",
            "name": "Makan mudah",
            "description": "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, ...",
            "pictureId": "22",
            "city": "Medan",
            "rating": 3.7
        }
    ]
  }
  ```

Implementasi dilakukan dengan menambahkan fungsi baru di `src/lib/api.js` untuk memanggil endpoint ini, dan contoh penggunaan di `src/App.jsx` atau komponen pencarian.

## Update di src/lib/api.js
Tambahkan fungsi `searchRestaurants` ke file `src/lib/api.js` yang sudah ada. Untuk route `/list`, gunakan `fetch`, sedangkan untuk route lainnya gunakan `axios`. Berikut kode lengkap file setelah update:

```javascript
import axios from 'axios';

const BASE_URL = 'https://restaurant-api.dicoding.dev';

export const fetchRestaurants = async () => {
  const response = await fetch(`${BASE_URL}/list`);
  if (!response.ok) {
    throw new Error('Failed to fetch restaurants');
  }
  const data = await response.json();
  return data.restaurants;
};

export const fetchRestaurantDetail = async (id) => {
  const response = await axios.get(`${BASE_URL}/detail/${id}`);
  return response.data.restaurant;
};

// Fungsi baru untuk search restaurant
export const searchRestaurants = async (query) => {
  try {
    const response = await axios.get(`${BASE_URL}/search?q=${encodeURIComponent(query)}`);
    return response.data; // Mengembalikan { error, founded, restaurants }
  } catch (error) {
    console.error('Error searching restaurants:', error);
    return { error: true, founded: 0, restaurants: [] };
  }
};
```

- **Penjelasan**:
  - Fungsi `searchRestaurants` menerima parameter `query` (string pencarian).
  - Menggunakan `axios.get` untuk memanggil endpoint `/search`.
  - `encodeURIComponent(query)` untuk menangani spasi atau karakter khusus di query.
  - Mengembalikan data response langsung, atau fallback jika error.
  - Pencarian akan mencocokkan nama, kategori, dan menu restoran berdasarkan API.

## Contoh Penggunaan di src/App.jsx
Untuk mengintegrasikan di aplikasi, gunakan fungsi ini di komponen utama atau halaman pencarian. Berikut contoh sederhana di `src/App.jsx` (update bagian yang relevan):

```jsx
import { useState, useEffect } from 'react';
import { searchRestaurants } from './lib/api'; // Import fungsi search
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState({ error: false, founded: 0, restaurants: [] });
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    const results = await searchRestaurants(searchQuery);
    setSearchResults(results);
    setLoading(false);
  };

  return (
    <div className="App">
      <h1>Restaurant Search</h1>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Cari restoran berdasarkan nama, kategori, atau menu..."
      />
      <button onClick={handleSearch} disabled={loading}>
        {loading ? 'Mencari...' : 'Search'}
      </button>

      {searchResults.error && <p>Error: Tidak ada hasil atau kesalahan pencarian.</p>}
      {!searchResults.error && searchResults.founded > 0 && (
        <div>
          <p>Ditemukan {searchResults.founded} restoran</p>
          <ul>
            {searchResults.restaurants.map((restaurant) => (
              <li key={restaurant.id}>
                <h3>{restaurant.name}</h3>
                <p>{restaurant.description}</p>
                <p>Kota: {restaurant.city} | Rating: {restaurant.rating}</p>
                <img src={`https://restaurant-api.dicoding.dev/images/small/${restaurant.pictureId}`} alt={restaurant.name} />
              </li>
            ))}
          </ul>
        </div>
      )}
      {!searchResults.error && searchResults.founded === 0 && <p>Tidak ada restoran ditemukan.</p>}
    </div>
  );
}

export default App;
```

- **Penjelasan Penggunaan**:
  - State `searchQuery` untuk input pencarian.
  - State `searchResults` menyimpan hasil dari API (error, founded, restaurants).
  - `handleSearch` memanggil `searchRestaurants` saat tombol ditekan.
  - Render hasil: Tampilkan daftar restoran jika ditemukan, dengan gambar dari API (gunakan `https://restaurant-api.dicoding.dev/images/small/${pictureId}`).
  - Handle loading dan error states untuk UX yang lebih baik.

## Langkah Selanjutnya
1. Update `src/lib/api.js` dengan fungsi `searchRestaurants`.
2. Integrasikan di `src/App.jsx` atau buat komponen terpisah (misal `SearchPage.jsx`).
3. Test dengan menjalankan `npm run dev` dan coba query seperti "Makan mudah" atau "Italian".
4. Jika perlu styling, tambahkan CSS di `src/App.css` untuk daftar hasil.

Catatan: API menggunakan base URL Dicoding, yang mendukung pencarian berdasarkan nama, kategori, dan menu. Pastikan tidak ada CORS issue saat development (Vite biasanya handle ini).
