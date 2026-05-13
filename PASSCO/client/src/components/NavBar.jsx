import { Link } from 'react-router-dom';
import logo from '../assets/logo.svg';

function NavBar({ user, onLogout }) {
  return (
    <header className="card" style={{ margin: '16px auto', width: 'min(1200px, 100%)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
      <Link to="/" className="flex-row" style={{ textDecoration: 'none', color: '#111827' }}>
        <img src={logo} alt="HTU Logo" style={{ width: 48, height: 48, borderRadius: 12, background: '#e2e8f0', padding: 8 }} />
        <div>
          <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>HTU Past Questions</div>
          <div style={{ color: '#6b7280', fontSize: '0.95rem' }}>Search, read, and save exam papers</div>
        </div>
      </Link>
      <nav className="flex-row" style={{ flexWrap: 'wrap', gap: '12px' }}>
        <Link to="/" className="outline small">Browse</Link>
        {user ? (
          <>
            <Link to="/bookmarks" className="outline small">Bookmarks</Link>
            {user.role === 'admin' && <Link to="/admin" className="outline small">Admin</Link>}
            <button className="primary small" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="outline small">Login</Link>
            <Link to="/register" className="primary small">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default NavBar;
