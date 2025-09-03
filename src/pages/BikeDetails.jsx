import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../lib/api';
import { getToken } from '../lib/auth';

export default function BikeDetails() {
  const { id } = useParams();
  const [bike, setBike] = useState(null);
  const [error, setError] = useState('');
  const nav = useNavigate();

  const token = getToken();

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get(`/bikes/${id}`);
        setBike(data);
      } catch (err) {
        setError('Bike not found');
      }
    })();
  }, [id]);

  const del = async () => {
    if (!confirm('Delete this listing?')) return;
    try {
      await api.delete(`/bikes/${id}`);
      nav('/');
    } catch (err) {
      alert(err.response?.data?.error || 'Delete failed');
    }
  };

  if (error) return <p>{error}</p>;
  if (!bike) return <p>Loading...</p>;

  return (
    <div className="card">
      <img className="bike-img" src={bike.imageUrl || 'https://via.placeholder.com/800x400?text=Bike'} alt="" style={{height:240}} />
      <h2 className="mt16">{bike.brand} {bike.model}</h2>
      <div className="mt8">{bike.year} • ₹{bike.price?.toLocaleString()} • {bike.kilometers_driven} km</div>
      <div className="mt8">Location: {bike.location}</div>
      <div className="row mt16">
        <Link className="btn" to="/">Back</Link>
        {token && (
          <>
            <Link className="btn" to={`/edit/${bike.id}`}>Edit</Link>
            <button className="btn danger" onClick={del}>Delete</button>
          </>
        )}
      </div>
    </div>
  );
}