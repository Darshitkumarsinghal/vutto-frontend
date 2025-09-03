import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../lib/api';
import { getToken } from '../lib/auth';

export default function BikeList() {
  const [bikes, setBikes] = useState([]);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);
  const nav = useNavigate();
  const token = getToken();

  const load = async (query='') => {
    setLoading(true);
    const { data } = await api.get('/bikes', { params: { q: query } });
    setBikes(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  return (
    <div>
      <div className="row">
        <input placeholder="Search by brand or model..." value={q} onChange={e=>setQ(e.target.value)} />
        <button className="btn" onClick={()=>load(q)}>Search</button>
        <div className="spacer" />
        {token && <button className="btn primary" onClick={()=>nav('/add')}>+ Add Bike</button>}
      </div>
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
      {!loading && bikes.length === 0 && <p className="mt16 center">No bikes found.</p>}
    </div>
  );
}