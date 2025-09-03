import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../lib/api';

export default function BikeForm({ mode }) {
  const isEdit = mode === 'edit';
  const { id } = useParams();
  const nav = useNavigate();
  const [form, setForm] = useState({
    brand: '', model: '', year: new Date().getFullYear(),
    price: '', kilometers_driven: '', location: '', imageUrl: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit && id) {
      (async () => {
        try {
          const { data } = await api.get(`/bikes/${id}`);
          setForm({
            brand: data.brand || '', model: data.model || '', year: data.year || new Date().getFullYear(),
            price: data.price || '', kilometers_driven: data.kilometers_driven || '',
            location: data.location || '', imageUrl: data.imageUrl || ''
          });
        } catch {
          setError('Failed to load bike');
        }
      })();
    }
  }, [isEdit, id]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isEdit) {
        await api.put(`/bikes/${id}`, {
          ...form,
          year: Number(form.year),
          price: Number(form.price),
          kilometers_driven: Number(form.kilometers_driven),
        });
      } else {
        await api.post('/bikes', {
          ...form,
          year: Number(form.year),
          price: Number(form.price),
          kilometers_driven: Number(form.kilometers_driven),
        });
      }
      nav('/');
    } catch (err) {
      const msg = err.response?.data?.errors?.[0]?.msg || err.response?.data?.error || 'Save failed';
      setError(msg);
    }
  };

  return (
    <div className="card">
      <h2>{isEdit ? 'Edit Bike' : 'Add Bike'}</h2>
      <form className="mt16" onSubmit={submit}>
        <label>Brand</label>
        <input name="brand" value={form.brand} onChange={change} required />
        <label className="mt8">Model</label>
        <input name="model" value={form.model} onChange={change} required />
        <label className="mt8">Year</label>
        <input name="year" type="number" value={form.year} onChange={change} required />
        <label className="mt8">Price (₹)</label>
        <input name="price" type="number" value={form.price} onChange={change} required />
        <label className="mt8">Kilometers Driven</label>
        <input name="kilometers_driven" type="number" value={form.kilometers_driven} onChange={change} required />
        <label className="mt8">Location</label>
        <input name="location" value={form.location} onChange={change} required />
        <label className="mt8">Image URL</label>
        <input name="imageUrl" value={form.imageUrl} onChange={change} placeholder="https://..." />
        {error && <p className="mt8" style={{color:'crimson'}}>{error}</p>}
        <div className="row mt16">
          <button className="btn">Save</button>
          <button type="button" className="btn" onClick={() => nav(-1)}>Cancel</button>
        </div>
      </form>
    </div>
  );
}