import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/api';

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    authService.logout();
    onLogout();
    navigate('/login');
  };

  if (!user) return null;

  const isAdmin = user.role === 'ROLE_ADMIN';

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Hotel Management</Link>
      </div>
      
      <div className="navbar-menu">
        <Link to="/" className="nav-link">Home</Link>
        
        {isAdmin && (
          <Link to="/admin" className="nav-link">Admin Dashboard</Link>
        )}
        
        <Link to="/my-bookings" className="nav-link">My Bookings</Link>
        
        <div className="navbar-user">
          <span>Welcome, {user.email}</span>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
