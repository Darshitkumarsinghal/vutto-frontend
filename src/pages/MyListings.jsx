import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../lib/api';

export default function MyListings() {
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    // Simple approach: load all then filter by owner using /bikes, since backend doesn't have /me route by spec
    const { data } = await api.get('/bikes');
    const tokenPayload = parseJwt(localStorage.getItem('mini_vutto_token'));
    const myId = tokenPayload?.id;
    setBikes(data.filter(b => b.sellerId === myId));
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  return (
    <div>
      <h2>My Listings</h2>
      <div className="mt16 grid">
        {loading ? <p>Loading...</p> : bikes.map(b => (
          <Link to={`/bikes/${b.id}`} key={b.id} className="card">
            <img className="bike-img" src={b.imageUrl || 'https://via.placeholder.com/400x240?text=Bike'} alt="" />
            <div className="mt8"><strong>{b.brand} {b.model}</strong></div>
            <div className="mt8">{b.year} • ₹{b.price.toLocaleString()} • {b.kilometers_driven} km</div>
            <div className="mt8" style={{fontSize:12, color:'#666'}}>{b.location}</div>
          </Link>
        ))}
      </div>
      {!loading && bikes.length === 0 && <p className="mt16 center">You have no listings yet.</p>}
    </div>
  );
}

function parseJwt (token) {
  if (!token) return null;
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  } catch { return null; }
}