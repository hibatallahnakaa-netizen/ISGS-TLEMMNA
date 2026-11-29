
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function NavBar() {
  const { username, handleLogout } = useAuth();
  const navigate = useNavigate();

  const logout = () => {
    handleLogout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <NavLink to="/home" className="brand">
        TLEMMNA<span>✳</span>
      </NavLink>

      <div className="nav-links">
        <NavLink to="/home">HOME</NavLink>
        <NavLink to="/list">ACTIVITIES</NavLink>
      </div>

      <div className="nav-user">
        <span>HI, {username}!</span>
        <button className="btn btn-pink btn-small" onClick={logout}>
          LOGOUT ↗
        </button>
      </div>
    </nav>
  );
}

export default NavBar;
