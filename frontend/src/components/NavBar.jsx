
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function NavBar() {
  const { username, handleLogout } = useAuth();
  const navigate = useNavigate();

  const logout = () => {
    handleLogout();
    navigate('/', { replace: true });
  };

  return (
    <nav>
      <Link to="/home">ISGS TLEMMNA</Link>

      <div>
        <Link to="/home">Home</Link>
        <Link to="/list">Activities</Link>
      </div>

      <div>
        <span>Welcome, {username}</span>
        <button type="button" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default NavBar;
