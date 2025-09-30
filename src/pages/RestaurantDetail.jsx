import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchRestaurantDetail } from '../lib/api';
import Layout from '../components/layout';

const RestaurantDetail = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchRestaurantDetail(id);
        setRestaurant(data);
      } catch (err) {
        setError('Gagal mengambil detail restoran. Silakan coba lagi.');
        console.error('Error fetching detail:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  if (loading) {
    return (
      <Layout>
        <div>Loading...</div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div>{error}</div>
        <Link to="/">Kembali ke Daftar Restoran</Link>
      </Layout>
    );
  }

  if (!restaurant) {
    return (
      <Layout>
        <div>Restoran tidak ditemukan.</div>
        <Link to="/">Kembali ke Daftar Restoran</Link>
      </Layout>
    );
  }

  return (
    <Layout>
      <div>
        <h1>{restaurant.name}</h1>
        <img src={`https://restaurant-api.dicoding.dev/images/medium/${restaurant.pictureId}`} alt={restaurant.name} />
        <p>{restaurant.description}</p>
        <p>Alamat: {restaurant.address}</p>
        <p>Kota: {restaurant.city}</p>
        <p>Rating: {restaurant.rating}</p>
        <h3>Kategori:</h3>
        <ul>
          {restaurant.categories?.map((category) => (
            <li key={category.name}>{category.name}</li>
          ))}
        </ul>
        <h3>Menu Makanan:</h3>
        <ul>
          {restaurant.menus?.foods?.map((food) => (
            <li key={food.name}>{food.name}</li>
          ))}
        </ul>
        <h3>Menu Minuman:</h3>
        <ul>
          {restaurant.menus?.drinks?.map((drink) => (
            <li key={drink.name}>{drink.name}</li>
          ))}
        </ul>
        <h3>Review Pelanggan:</h3>
        <ul>
          {restaurant.customerReviews?.map((review, index) => (
            <li key={index}>
              <strong>{review.name}</strong>: {review.review} ({review.date})
            </li>
          ))}
        </ul>
        <Link to="/">Kembali ke Daftar Restoran</Link>
      </div>
    </Layout>
  );
};

export default RestaurantDetail;
