import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import BikeList from './pages/BikeList.jsx';
import BikeDetails from './pages/BikeDetails.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import BikeForm from './pages/BikeForm.jsx';
import MyListings from './pages/MyListings.jsx';
import { getToken, setToken, clearToken } from './lib/auth.js';

function Nav() {
  const nav = useNavigate();
  const token = getToken();
  const logout = () => { clearToken(); nav('/login'); };
  return (
    <div className="nav">
      <Link to="/">Mini Vutto</Link>
      <div className="spacer" />
      <Link to="/">Bikes</Link>
      {token && <Link to="/my">My Listings</Link>}
      {token ? (
        <button className="btn" onClick={logout}>Logout</button>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <div className="container">
        <Routes>
          <Route path="/" element={<BikeList />} />
          <Route path="/bikes/:id" element={<BikeDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/add" element={<BikeForm mode="add" />} />
          <Route path="/edit/:id" element={<BikeForm mode="edit" />} />
          <Route path="/my" element={<MyListings />} />
        </Routes>
      </div>
    </>
  );
}