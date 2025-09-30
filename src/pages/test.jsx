import React, { useState, useEffect } from "react";
import axios from 'axios'; // Import Axios library

const test = () => {
  // State untuk menyimpan data dari API
  const [data, setData] = useState([]);
  const url = 'https://64d358c767b2662bf3dc103e.mockapi.io/api/v1/cars';

  // useEffect akan dipanggil saat komponen dimuat ke dalam DOM
  useEffect(() => {
    // Fungsi untuk mengambil data dari API
    const fetchData = async () => {
      try {
        // Mengambil data dari API menggunakan Axios
        const response = await axios.get(url);
        // Mengambil data dari response
        const jsonData = response.data;
        // Menyimpan data ke dalam state
        setData(jsonData);
      } catch (error) {
      // menanggani error yang terjadi
        console.error('Error fetching data:', error);
      } 
    };

    // Memanggil fungsi fetchData
    fetchData();
  }, []); // useEffect hanya akan dipanggil sekali setelah mounting

  console.log(data); // Menampilkan data di console untuk debugging

  return (
    <div>
      <h1>Data from API</h1>
        <ul>
          {/* Menggunakan map untuk merender data ke dalam elemen */}
          {data.map((item) => (
            <div key={item.id}>
              <li>{item.name}</li>
              <p>{item.createdAt}</p>
            </div>
          ))}
        </ul>
    </div>
  );
};

export default test;